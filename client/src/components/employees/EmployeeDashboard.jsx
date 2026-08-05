import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { User, FileText, DollarSign, Calendar, Clock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalLeaves: 0,
    pendingLeaves: 0,
    approvedLeaves: 0,
    rejectedLeaves: 0,
    lastSalary: 0
  });
  const [recentLeaves, setRecentLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch leaves
      const leavesRes = await api.get('/leaves');
      const leaves = leavesRes.data;

      setStats({
        totalLeaves: leaves.length,
        pendingLeaves: leaves.filter(l => l.status === 'pending').length,
        approvedLeaves: leaves.filter(l => l.status === 'approved').length,
        rejectedLeaves: leaves.filter(l => l.status === 'rejected').length
      });

      setRecentLeaves(leaves.slice(0, 5));

      // Fetch salary
      try {
        const salaryRes = await api.get('/salary');
        if (salaryRes.data.length > 0) {
          setStats(prev => ({ ...prev, lastSalary: salaryRes.data[0].netSalary }));
        }
      } catch (error) {
        console.log('No salary records found');
      }

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon: Icon, bgColor, iconColor }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-xl transition-all"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-gray-800">{value}</h3>
        </div>
        <div className={`${bgColor} p-4 rounded-xl`}>
          <Icon className={`w-8 h-8 ${iconColor}`} />
        </div>
      </div>
    </motion.div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-teal-600 to-cyan-600 rounded-xl shadow-lg p-8 text-white"
      >
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}! 👋</h1>
        <p className="text-teal-100">Here's your overview for today</p>
        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-teal-100">Department</p>
            <p className="font-semibold">{user?.department?.name}</p>
          </div>
          <div>
            <p className="text-teal-100">Position</p>
            <p className="font-semibold">{user?.position}</p>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Leaves"
          value={stats.totalLeaves}
          icon={FileText}
          bgColor="bg-blue-100"
          iconColor="text-blue-600"
        />
        <StatCard
          title="Pending Leaves"
          value={stats.pendingLeaves}
          icon={Clock}
          bgColor="bg-amber-100"
          iconColor="text-amber-600"
        />
        <StatCard
          title="Approved Leaves"
          value={stats.approvedLeaves}
          icon={Calendar}
          bgColor="bg-green-100"
          iconColor="text-green-600"
        />
        <StatCard
          title="Last Salary"
          value={`$${stats.lastSalary}`}
          icon={DollarSign}
          bgColor="bg-purple-100"
          iconColor="text-purple-600"
        />
      </div>

      {/* Recent Leaves */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
      >
        <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Leave Requests</h3>
        <div className="space-y-3">
          {recentLeaves.length > 0 ? (
            recentLeaves.map((leave) => (
              <div
                key={leave._id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-800 capitalize">{leave.leaveType} Leave</p>
                  <p className="text-sm text-gray-600">
                    {new Date(leave.fromDate).toLocaleDateString()} - {new Date(leave.toDate).toLocaleDateString()}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  leave.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                  leave.status === 'approved' ? 'bg-green-100 text-green-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {leave.status}
                </span>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-8">No leave requests yet</p>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default EmployeeDashboard;
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Building2, UserCheck, Clock, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import StatsCard from './StatsCard';
import { AttendanceChart, DepartmentChart } from './Charts';
import api from '../../utils/api';
import { getAttritionStats } from '../../utils/attritionService';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    presentToday: 0,
    pendingLeaves: 0
  });

  const [attendanceData, setAttendanceData] = useState([]);
  const [departmentData, setDepartmentData] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [attritionStats, setAttritionStats] = useState({ highRisk: 0, mediumRisk: 0, lowRisk: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      const [employeesRes, departmentsRes, attendanceRes, leavesRes] = await Promise.all([
        api.get('/employees'),
        api.get('/departments'),
        api.get('/attendance/today'),
        api.get('/leaves?status=pending')
      ]);

      const employees = employeesRes.data;
      const departments = departmentsRes.data;
      const attendance = attendanceRes.data;
      const leaves = leavesRes.data;

      setStats({
        totalEmployees: employees.length,
        totalDepartments: departments.length,
        presentToday: attendance.filter(a => a.status === 'present').length,
        pendingLeaves: leaves.length
      });

      const last5Days = await getLastWeekAttendance();
      setAttendanceData(last5Days);

      const deptDistribution = departments.map(dept => ({
        name: dept.name,
        value: dept.employeeCount || 0
      })).filter(d => d.value > 0);
      setDepartmentData(deptDistribution);

      await fetchRecentActivities(employees);

      // Calculate attrition stats
      const attritionData = getAttritionStats(employees);
      setAttritionStats(attritionData);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getLastWeekAttendance = async () => {
    try {
      const today = new Date();
      const last5Days = [];
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

      for (let i = 4; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];

        const res = await api.get(`/attendance?startDate=${dateStr}&endDate=${dateStr}`);
        const dayAttendance = res.data;

        const present = dayAttendance.filter(a => a.status === 'present').length;
        const absent = dayAttendance.filter(a => a.status === 'absent').length;

        last5Days.push({
          day: dayNames[date.getDay()],
          present: present,
          absent: absent
        });
      }

      return last5Days;
    } catch (error) {
      console.error('Error fetching weekly attendance:', error);
      return [];
    }
  };

  const fetchRecentActivities = async (employees) => {
    try {
      const activities = [];

      const recentEmployees = employees
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 3);

      recentEmployees.forEach(emp => {
        const timeAgo = getTimeAgo(new Date(emp.createdAt));
        activities.push({
          action: 'New employee added',
          name: emp.name,
          time: timeAgo,
          color: 'text-green-600'
        });
      });

      const leavesRes = await api.get('/leaves?status=approved');
      const recentLeaves = leavesRes.data.slice(0, 2);

      recentLeaves.forEach(leave => {
        const timeAgo = getTimeAgo(new Date(leave.createdAt));
        activities.push({
          action: 'Leave approved',
          name: leave.employee?.name || 'Unknown',
          time: timeAgo,
          color: 'text-blue-600'
        });
      });

      const salaryRes = await api.get('/salary');
      const recentSalaries = salaryRes.data
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 2);

      recentSalaries.forEach(sal => {
        const timeAgo = getTimeAgo(new Date(sal.createdAt));
        activities.push({
          action: 'Salary processed',
          name: sal.employee?.name || 'Unknown',
          time: timeAgo,
          color: 'text-purple-600'
        });
      });

      activities.sort((a, b) => {
        const timeA = parseTimeAgo(a.time);
        const timeB = parseTimeAgo(b.time);
        return timeA - timeB;
      });

      setRecentActivities(activities.slice(0, 5));
    } catch (error) {
      console.error('Error fetching recent activities:', error);
    }
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) {
      return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    } else {
      return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
    }
  };

  const parseTimeAgo = (timeStr) => {
    const parts = timeStr.split(' ');
    const value = parseInt(parts[0]);
    const unit = parts[1];

    if (unit.includes('minute')) return value;
    if (unit.includes('hour')) return value * 60;
    if (unit.includes('day')) return value * 1440;
    return 0;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Page Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-sm sm:text-base text-gray-600 mt-1">Welcome back! Here's your overview.</p>
      </motion.div>

      {/* Stats Grid - Responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatsCard
          title="Total Employees"
          value={stats.totalEmployees}
          icon={Users}
          bgColor="bg-teal-100"
          iconColor="text-teal-600"
        />
        <StatsCard
          title="Total Departments"
          value={stats.totalDepartments}
          icon={Building2}
          bgColor="bg-blue-100"
          iconColor="text-blue-600"
        />
        <StatsCard
          title="Present Today"
          value={stats.presentToday}
          icon={UserCheck}
          bgColor="bg-green-100"
          iconColor="text-green-600"
        />
        <StatsCard
          title="Pending Leaves"
          value={stats.pendingLeaves}
          icon={Clock}
          bgColor="bg-amber-100"
          iconColor="text-amber-600"
        />
      </div>

      {/* Attrition Prediction Button - Only for Admin */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-r from-teal-600 to-cyan-600 rounded-xl shadow-lg p-4 sm:p-6 text-white"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-white bg-opacity-20 backdrop-blur-sm p-3 sm:p-4 rounded-xl">
              <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold mb-1">Employee Attrition Prediction</h3>
              <p className="text-xs sm:text-sm text-teal-50">
                AI-powered insights to identify and prevent employee turnover
              </p>
              {attritionStats.highRisk > 0 && (
                <div className="flex items-center gap-2 mt-2">
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                    {attritionStats.highRisk} High Risk
                  </span>
                  {attritionStats.mediumRisk > 0 && (
                    <span className="bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded">
                      {attritionStats.mediumRisk} Medium Risk
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
          <button
            onClick={() => navigate('/dashboard/attrition')}
            className="w-full sm:w-auto bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:bg-teal-50 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
            View Predictions
          </button>
        </div>
      </motion.div>

      {/* Charts - Responsive */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {attendanceData.length > 0 && <AttendanceChart data={attendanceData} />}
        {departmentData.length > 0 && <DepartmentChart data={departmentData} />}
      </div>

      {/* Recent Activity */}
      {recentActivities.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-md p-4 sm:p-6 border border-gray-100"
        >
          <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-4">Recent Activity</h3>
          <div className="space-y-3 sm:space-y-4">
            {recentActivities.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors gap-2 sm:gap-0"
              >
                <div>
                  <p className="font-medium text-sm sm:text-base text-gray-800">{activity.action}</p>
                  <p className="text-xs sm:text-sm text-gray-600">{activity.name}</p>
                </div>
                <span className={`text-xs sm:text-sm ${activity.color}`}>{activity.time}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* No Data Message */}
      {stats.totalEmployees === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-teal-50 border border-teal-200 rounded-xl p-6 sm:p-8 text-center"
        >
          <Users className="w-12 h-12 sm:w-16 sm:h-16 text-teal-600 mx-auto mb-4" />
          <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">Welcome to EMS!</h3>
          <p className="text-sm sm:text-base text-gray-600 mb-4">
            Get started by adding departments and employees to your system.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <button
              onClick={() => window.location.href = '/dashboard/departments'}
              className="bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition-colors text-sm sm:text-base"
            >
              Add Department
            </button>
            <button
              onClick={() => window.location.href = '/dashboard/employees'}
              className="bg-white text-teal-600 border border-teal-600 px-6 py-2 rounded-lg hover:bg-teal-50 transition-colors text-sm sm:text-base"
            >
              Add Employee
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Dashboard;
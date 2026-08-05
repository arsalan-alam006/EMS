import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Briefcase, Building2, Calendar, DollarSign } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const EmployeeProfile = () => {
  const { user } = useAuth();

  const InfoCard = ({ icon: Icon, label, value }) => (
    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
      <div className="bg-teal-100 p-3 rounded-lg">
        <Icon className="w-6 h-6 text-teal-600" />
      </div>
      <div>
        <p className="text-sm text-gray-600">{label}</p>
        <p className="font-semibold text-gray-800">{value || 'N/A'}</p>
      </div>
    </div>
  );

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return 'N/A';
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
        <p className="text-gray-600 mt-1">View your personal information</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-md p-8 border border-gray-100"
      >
        {/* Profile Header */}
        <div className="flex items-center gap-6 pb-6 border-b border-gray-200">
          <div className="w-24 h-24 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
            {user?.name?.charAt(0)}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{user?.name}</h2>
            <p className="text-gray-600">{user?.position}</p>
            <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              {user?.status === 'active' ? 'Active' : 'Inactive'}
            </span>
          </div>
        </div>

        {/* Profile Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <InfoCard icon={Mail} label="Email Address" value={user?.email} />
          <InfoCard icon={Phone} label="Phone Number" value={user?.phone} />
          <InfoCard icon={Building2} label="Department" value={user?.department?.name} />
          <InfoCard icon={Briefcase} label="Position" value={user?.position} />
          <InfoCard icon={DollarSign} label="Salary" value={user?.salary ? `$${user.salary}` : 'N/A'} />
          <InfoCard 
            icon={Calendar} 
            label="Join Date" 
            value={formatDate(user?.joinDate)} 
          />
        </div>
      </motion.div>
    </div>
  );
};

export default EmployeeProfile;
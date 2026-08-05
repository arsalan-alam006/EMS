import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  Building2,
  CalendarCheck,
  DollarSign,
  FileText,
  ClipboardList,
  Settings,
  Shield,
  TrendingUp
} from 'lucide-react';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const [isHovered, setIsHovered] = useState(false);

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Users, label: 'Employees', path: '/dashboard/employees' },
    { icon: Building2, label: 'Departments', path: '/dashboard/departments' },
    { icon: TrendingUp, label: 'Attrition Prediction', path: '/dashboard/attrition' },
    { icon: FileText, label: 'Leaves', path: '/dashboard/leaves' },
    { icon: DollarSign, label: 'Salary', path: '/dashboard/salary' },
    { icon: CalendarCheck, label: 'Attendance', path: '/dashboard/attendance' },
    { icon: ClipboardList, label: 'Attendance Report', path: '/dashboard/attendance-report' },
    { icon: Shield, label: 'Admin Management', path: '/dashboard/admin-management' },
    { icon: Settings, label: 'Settings', path: '/dashboard/settings' }
  ];

  // Determine if sidebar should be expanded
  const sidebarExpanded = isOpen || isHovered;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarExpanded ? 256 : 80 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="fixed left-0 top-0 h-screen bg-gradient-to-b from-teal-900 via-teal-800 to-teal-900 text-white z-30 shadow-2xl hidden lg:block"
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-teal-700 flex-shrink-0">
            <motion.div
              initial={false}
              animate={{ justifyContent: sidebarExpanded ? 'flex-start' : 'center' }}
              className="flex items-center"
            >
              {sidebarExpanded ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-3"
                >
                  <div className="bg-white bg-opacity-20 backdrop-blur-sm p-2 rounded-lg flex-shrink-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="overflow-hidden">
                    <h1 className="font-bold text-lg whitespace-nowrap">EMS</h1>
                    <p className="text-xs text-teal-200 whitespace-nowrap">Admin Panel</p>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-white bg-opacity-20 backdrop-blur-sm p-2 rounded-lg">
                  <Users className="w-6 h-6" />
                </div>
              )}
            </motion.div>
          </div>

          {/* Navigation - NO SCROLLING - Static */}
          <nav className="flex-1 py-6 px-3 overflow-hidden flex flex-col justify-center">
            <div className="space-y-2">
              {menuItems.map((item, index) => (
                <NavLink
                  key={index}
                  to={item.path}
                  end={item.path === '/dashboard'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                      isActive
                        ? 'bg-white bg-opacity-20 text-white shadow-lg'
                        : 'hover:bg-white hover:bg-opacity-10 text-teal-100'
                    }`
                  }
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  {sidebarExpanded && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="font-medium whitespace-nowrap overflow-hidden text-ellipsis"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </NavLink>
              ))}
            </div>
          </nav>
        </div>
      </motion.aside>

      {/* Mobile Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : -256 }}
        className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-teal-900 via-teal-800 to-teal-900 text-white z-30 shadow-2xl lg:hidden"
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-teal-700 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="bg-white bg-opacity-20 backdrop-blur-sm p-2 rounded-lg">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h1 className="font-bold text-lg">EMS</h1>
                <p className="text-xs text-teal-200">Admin Panel</p>
              </div>
            </div>
          </div>

          {/* Navigation - Mobile with scroll */}
          <nav className="flex-1 py-6 px-3 overflow-y-auto">
            <div className="space-y-2">
              {menuItems.map((item, index) => (
                <NavLink
                  key={index}
                  to={item.path}
                  end={item.path === '/dashboard'}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-white bg-opacity-20 text-white shadow-lg'
                        : 'hover:bg-white hover:bg-opacity-10 text-teal-100'
                    }`
                  }
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              ))}
            </div>
          </nav>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
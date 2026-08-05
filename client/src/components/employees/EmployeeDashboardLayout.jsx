import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  User, 
  FileText, 
  DollarSign, 
  Settings, 
  LogOut,
  Menu
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import NotificationDropdown from '../common/NotificationDropdown';

const EmployeeDashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/employee-dashboard' },
    { icon: User, label: 'My Profile', path: '/employee-dashboard/profile' },
    { icon: FileText, label: 'My Leaves', path: '/employee-dashboard/leaves' },
    { icon: DollarSign, label: 'My Salary', path: '/employee-dashboard/salary' },
    { icon: Settings, label: 'Settings', path: '/employee-dashboard/settings' }
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const sidebarExpanded = sidebarOpen || isHovered;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Desktop Sidebar - Hover to expand */}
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
                    <User className="w-6 h-6" />
                  </div>
                  <div className="overflow-hidden">
                    <h1 className="font-bold text-lg whitespace-nowrap">EMS</h1>
                    <p className="text-xs text-teal-200 whitespace-nowrap">Employee Portal</p>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-white bg-opacity-20 backdrop-blur-sm p-2 rounded-lg">
                  <User className="w-6 h-6" />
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
                  end={item.path === '/employee-dashboard'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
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
        animate={{ x: sidebarOpen ? 0 : -256 }}
        className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-teal-900 via-teal-800 to-teal-900 text-white z-30 shadow-2xl lg:hidden"
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-teal-700 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="bg-white bg-opacity-20 backdrop-blur-sm p-2 rounded-lg">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h1 className="font-bold text-lg">EMS</h1>
                <p className="text-xs text-teal-200">Employee Portal</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 py-6 px-3 overflow-y-auto">
            <div className="space-y-2">
              {menuItems.map((item, index) => (
                <NavLink
                  key={index}
                  to={item.path}
                  end={item.path === '/employee-dashboard'}
                  onClick={() => setSidebarOpen(false)}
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

      {/* Main Content */}
      <div className="lg:ml-20 transition-all duration-300">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
            </button>

            <div className="flex items-center gap-2 sm:gap-4 ml-auto">
              <NotificationDropdown />

              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-2 sm:gap-3 p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 sm:w-9 sm:h-9 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-sm font-semibold text-gray-700 truncate max-w-32">{user?.name}</p>
                    <p className="text-xs text-gray-500 truncate max-w-32">{user?.position}</p>
                  </div>
                </button>

                <AnimatePresence>
                  {showDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2"
                    >
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-700 truncate">{user?.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                      </div>

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2 hover:bg-red-50 transition-colors text-left text-red-600"
                      >
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm font-medium">Logout</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default EmployeeDashboardLayout;
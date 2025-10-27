import React, { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { SidebarContext } from "../context/SidebarContext";
import { 
  FaUserShield,
  FaChartBar, 
  FaUsers, 
  FaBusinessTime,
  FaStar,
  FaCog,
  FaDatabase,
  FaShieldAlt,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaHome,
  FaFileAlt,
  FaBell,
  FaTools
} from "react-icons/fa";

const AdminSideNav = () => {
  const { user, logout } = useAuth();
  const { isCollapsed, toggleSidebar } = useContext(SidebarContext);
  const navigate = useNavigate();
  
  console.log('AdminSideNav rendering...', { user, isCollapsed }); // Debug log

  const handleLogout = () => {
    logout();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const adminMenuItems = [
    {
      path: "/admin",
      icon: FaChartBar,
      label: "Dashboard",
      end: true
    },
    {
      path: "/admin/users",
      icon: FaUsers,
      label: "User Management"
    },
    {
      path: "/admin/businesses",
      icon: FaBusinessTime,
      label: "Businesses"
    },
    {
      path: "/admin/reviews",
      icon: FaStar,
      label: "Reviews"
    },
    {
      path: "/admin/analytics",
      icon: FaDatabase,
      label: "Analytics"
    },
    {
      path: "/admin/reports",
      icon: FaFileAlt,
      label: "Reports"
    },
    {
      path: "/admin/notifications",
      icon: FaBell,
      label: "Notifications"
    },
    {
      path: "/admin/settings",
      icon: FaCog,
      label: "Settings"
    },
    {
      path: "/admin/system",
      icon: FaTools,
      label: "System Tools"
    }
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {!isCollapsed && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full bg-gradient-to-b from-[#1a1b2e] to-[#16213e] 
        border-r border-white/10 z-50 transition-all duration-300 ease-in-out
        ${isCollapsed ? '-translate-x-full lg:translate-x-0 lg:w-20' : 'w-72 lg:w-72'}
        flex flex-col
      `}>
        
        {/* Header */}
        {/* <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className={`flex items-center gap-3 ${isCollapsed ? 'lg:justify-center' : ''}`}>
            <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-lg flex items-center justify-center">
              <FaUserShield className="text-white text-lg" />
            </div>
            {!isCollapsed && (
              <div>
                <h1 className="text-white font-bold text-lg">Admin Panel</h1>
                <p className="text-white/60 text-xs">System Management</p>
              </div>
            )}
          </div>
          
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-2 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors"
          >
            <FaTimes />
          </button>
        </div> */}

        {/* Admin Info */}
        <div className={`p-4 border-b border-white/10 ${isCollapsed ? 'lg:px-2' : ''}`}>
          <div className={`flex items-center gap-3 ${isCollapsed ? 'lg:justify-center' : ''}`}>
            <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-red-400 font-medium text-sm">
                {user?.name?.charAt(0)?.toUpperCase() || 'A'}
              </span>
            </div>
            {!isCollapsed && (
              <div className="min-w-0 flex-1">
                <p className="text-white font-medium text-sm truncate">
                  {user?.name || 'Admin User'}
                </p>
                <p className="text-white/60 text-xs truncate">
                  {user?.email || 'admin@example.com'}
                </p>
                <span className="inline-block px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded-full mt-1">
                  Administrator
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 overflow-y-auto py-4">
          <div className="space-y-1 px-3">
            {adminMenuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200
                  ${isActive 
                    ? 'bg-red-500/20 text-red-400 border-l-4 border-red-400' 
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                  }
                  ${isCollapsed ? 'lg:justify-center lg:px-2' : ''}
                `}
                title={isCollapsed ? item.label : ''}
              >
                <item.icon className={`flex-shrink-0 ${isCollapsed ? 'text-lg' : 'text-base'}`} />
                {!isCollapsed && (
                  <span className="font-medium text-sm">{item.label}</span>
                )}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Quick Actions */}
        {/* {!isCollapsed && (
          <div className="p-4 border-t border-white/10">
            <div className="bg-gradient-to-r from-red-500/10 to-red-600/10 border border-red-500/20 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <FaShieldAlt className="text-red-400 text-sm" />
                <span className="text-white font-medium text-sm">System Status</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-white/60 text-xs">All systems operational</span>
              </div>
            </div>
          </div>
        )} */}

        {/* Footer Actions */}
        <div className="p-4 border-t border-white/10">
          <div className={`space-y-2 ${isCollapsed ? 'lg:space-y-1' : ''}`}>
            {/* <NavLink
              to="/dashboard"
              className={`
                flex items-center gap-3 px-3 py-2 rounded-lg transition-colors
                text-white/70 hover:text-white hover:bg-white/10
                ${isCollapsed ? 'lg:justify-center lg:px-2' : ''}
              `}
              title={isCollapsed ? 'Back to User Dashboard' : ''}
            >
              <FaHome className="flex-shrink-0" />
              {!isCollapsed && <span className="text-sm">User Dashboard</span>}
            </NavLink> */}
            
            <button
              onClick={handleLogout}
              className={`
                w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors
                text-red-400 hover:text-red-300 hover:bg-red-500/10
                ${isCollapsed ? 'lg:justify-center lg:px-2' : ''}
              `}
              title={isCollapsed ? 'Logout' : ''}
            >
              <FaSignOutAlt className="flex-shrink-0" />
              {!isCollapsed && <span className="text-sm">Logout</span>}
            </button>
          </div>
        </div>
      </div>

      {/* Toggle Button for Desktop */}
      <button
        onClick={toggleSidebar}
        className={`
          hidden lg:flex fixed top-4 z-50 p-2 rounded-lg bg-[#1a1b2e] border border-white/10
          text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300
          ${isCollapsed ? 'left-24' : 'left-76'}
        `}
      >
        <FaBars />
      </button>
    </>
  );
};

export default AdminSideNav;

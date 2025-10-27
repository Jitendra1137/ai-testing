import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { 
  FaUsers, 
  FaChartBar, 
  FaBusinessTime,
  FaStar,
  FaShieldAlt,
  FaSpinner,
  FaArrowUp,
  FaArrowDown
} from "react-icons/fa";

const BACKEND_URL = import.meta.env.VITE_API_BASE_URL;

const AdminOverview = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBusinesses: 0,
    totalReviews: 0,
    activeUsers: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/admin/stats`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const StatCard = ({ icon: Icon, title, value, color, trend, description }) => (
    <div className="bg-[#121324]/90 border border-white/5 rounded-xl p-6 hover:border-white/10 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="text-xl" />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-sm ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
            {trend > 0 ? <FaArrowUp /> : <FaArrowDown />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div>
        <p className="text-white/60 text-sm font-medium mb-1">{title}</p>
        <p className="text-3xl font-bold text-white mb-1">{value.toLocaleString()}</p>
        {description && (
          <p className="text-white/50 text-xs">{description}</p>
        )}
      </div>
    </div>
  );

  const ActivityItem = ({ type, message, time, status }) => (
    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
      <div className={`w-2 h-2 rounded-full ${
        status === 'success' ? 'bg-green-400' : 
        status === 'warning' ? 'bg-yellow-400' : 
        status === 'error' ? 'bg-red-400' : 'bg-blue-400'
      }`}></div>
      <div className="flex-1">
        <p className="text-sm text-white/80">{message}</p>
        <p className="text-xs text-white/50">{time}</p>
      </div>
    </div>
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <FaSpinner className="text-2xl text-blue-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-red-500/10 to-red-600/10 border border-red-500/20 rounded-xl p-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
            <FaShieldAlt className="text-red-400 text-xl" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">
              Welcome back, {user?.name || 'Administrator'}
            </h1>
            <p className="text-white/60 mt-1">
              Here's what's happening with your platform today.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={FaUsers}
          title="Total Users"
          value={stats.totalUsers}
          color="bg-blue-500/20 text-blue-400"
          trend={12}
          description="Registered users"
        />
        <StatCard
          icon={FaShieldAlt}
          title="Active Users"
          value={stats.activeUsers}
          color="bg-green-500/20 text-green-400"
          trend={8}
          description="Currently active"
        />
        <StatCard
          icon={FaBusinessTime}
          title="Total Businesses"
          value={stats.totalBusinesses}
          color="bg-purple-500/20 text-purple-400"
          trend={15}
          description="Registered businesses"
        />
        <StatCard
          icon={FaStar}
          title="Total Reviews"
          value={stats.totalReviews}
          color="bg-yellow-500/20 text-yellow-400"
          trend={5}
          description="Platform reviews"
        />
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-[#121324]/90 border border-white/5 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
            <button className="text-blue-400 hover:text-blue-300 text-sm transition-colors">
              View All
            </button>
          </div>
          <div className="space-y-3">
            <ActivityItem
              type="user"
              message="New user registered: john.doe@example.com"
              time="2 minutes ago"
              status="success"
            />
            <ActivityItem
              type="business"
              message="Business 'Tech Solutions Inc.' updated profile"
              time="15 minutes ago"
              status="info"
            />
            <ActivityItem
              type="review"
              message="New 5-star review received"
              time="1 hour ago"
              status="success"
            />
            <ActivityItem
              type="system"
              message="System backup completed successfully"
              time="2 hours ago"
              status="success"
            />
            <ActivityItem
              type="warning"
              message="High memory usage detected on server"
              time="3 hours ago"
              status="warning"
            />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-[#121324]/90 border border-white/5 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">System Health</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-white/70">Server Status</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm">Online</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/70">Database</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm">Connected</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/70">API Response Time</span>
              <span className="text-white text-sm">45ms</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/70">Uptime</span>
              <span className="text-white text-sm">99.9%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/70">Active Sessions</span>
              <span className="text-white text-sm">{stats.activeUsers}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Chart Placeholder */}
      <div className="bg-[#121324]/90 border border-white/5 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Platform Analytics</h3>
        <div className="h-64 flex items-center justify-center border-2 border-dashed border-white/10 rounded-lg">
          <div className="text-center">
            <FaChartBar className="text-4xl text-white/30 mx-auto mb-2" />
            <p className="text-white/50">Analytics chart will be displayed here</p>
            <p className="text-white/30 text-sm">Integration with analytics service pending</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;

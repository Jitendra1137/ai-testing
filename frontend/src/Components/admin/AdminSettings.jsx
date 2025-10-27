import React from "react";
import { FaCog, FaSave, FaShieldAlt, FaDatabase, FaEnvelope, FaGlobe } from "react-icons/fa";

const AdminSettings = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <FaCog className="text-gray-400" />
            System Settings
          </h1>
          <p className="text-white/60 mt-1">
            Configure platform settings and preferences
          </p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors">
          <FaSave /> Save Changes
        </button>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General Settings */}
        <div className="bg-[#121324]/90 border border-white/5 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <FaGlobe className="text-blue-400" />
            <h3 className="text-lg font-semibold text-white">General Settings</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">
                Platform Name
              </label>
              <input
                type="text"
                defaultValue="Clurst AI Review"
                className="w-full bg-[#1a1a2e] border border-white/10 rounded-lg px-3 py-2 text-white/90"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">
                Support Email
              </label>
              <input
                type="email"
                defaultValue="support@clurst.io"
                className="w-full bg-[#1a1a2e] border border-white/10 rounded-lg px-3 py-2 text-white/90"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">
                Maintenance Mode
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-white/70 text-sm">Enable maintenance mode</span>
              </label>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-[#121324]/90 border border-white/5 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <FaShieldAlt className="text-red-400" />
            <h3 className="text-lg font-semibold text-white">Security Settings</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">
                Session Timeout (minutes)
              </label>
              <input
                type="number"
                defaultValue="60"
                className="w-full bg-[#1a1a2e] border border-white/10 rounded-lg px-3 py-2 text-white/90"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">
                Max Login Attempts
              </label>
              <input
                type="number"
                defaultValue="5"
                className="w-full bg-[#1a1a2e] border border-white/10 rounded-lg px-3 py-2 text-white/90"
              />
            </div>
            <div>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span className="text-white/70 text-sm">Require email verification</span>
              </label>
            </div>
          </div>
        </div>

        {/* Email Settings */}
        <div className="bg-[#121324]/90 border border-white/5 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <FaEnvelope className="text-green-400" />
            <h3 className="text-lg font-semibold text-white">Email Settings</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">
                SMTP Server
              </label>
              <input
                type="text"
                placeholder="smtp.gmail.com"
                className="w-full bg-[#1a1a2e] border border-white/10 rounded-lg px-3 py-2 text-white/90"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">
                SMTP Port
              </label>
              <input
                type="number"
                defaultValue="587"
                className="w-full bg-[#1a1a2e] border border-white/10 rounded-lg px-3 py-2 text-white/90"
              />
            </div>
            <div>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span className="text-white/70 text-sm">Enable email notifications</span>
              </label>
            </div>
          </div>
        </div>

        {/* Database Settings */}
        <div className="bg-[#121324]/90 border border-white/5 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <FaDatabase className="text-purple-400" />
            <h3 className="text-lg font-semibold text-white">Database Settings</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-white/70">Connection Status</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm">Connected</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/70">Last Backup</span>
              <span className="text-white/90 text-sm">2 hours ago</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/70">Database Size</span>
              <span className="text-white/90 text-sm">2.4 GB</span>
            </div>
            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg text-sm font-medium transition-colors">
              Create Backup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;

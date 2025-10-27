import React from "react";
import { FaBusinessTime, FaPlus, FaDownload } from "react-icons/fa";

const AdminBusinesses = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <FaBusinessTime className="text-purple-400" />
            Business Management
          </h1>
          <p className="text-white/60 mt-1">
            Manage all registered businesses on the platform
          </p>
        </div>
        <div className="flex gap-3">
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors">
            <FaPlus /> Add Business
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors">
            <FaDownload /> Export
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="bg-[#121324]/90 border border-white/5 rounded-xl p-8">
        <div className="text-center">
          <FaBusinessTime className="text-6xl text-white/20 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Business Management</h3>
          <p className="text-white/60 mb-4">
            This section will contain comprehensive business management features including:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
            <div className="bg-white/5 p-4 rounded-lg">
              <h4 className="font-medium text-white mb-2">Business Listings</h4>
              <p className="text-white/60 text-sm">View and manage all registered businesses</p>
            </div>
            <div className="bg-white/5 p-4 rounded-lg">
              <h4 className="font-medium text-white mb-2">Verification Status</h4>
              <p className="text-white/60 text-sm">Approve or reject business verifications</p>
            </div>
            <div className="bg-white/5 p-4 rounded-lg">
              <h4 className="font-medium text-white mb-2">Subscription Management</h4>
              <p className="text-white/60 text-sm">Monitor business subscription plans</p>
            </div>
            <div className="bg-white/5 p-4 rounded-lg">
              <h4 className="font-medium text-white mb-2">Performance Analytics</h4>
              <p className="text-white/60 text-sm">Track business performance metrics</p>
            </div>
          </div>
          <p className="text-white/40 text-sm mt-6">Coming soon...</p>
        </div>
      </div>
    </div>
  );
};

export default AdminBusinesses;

import React, { useContext } from "react";
import { Outlet } from "react-router-dom";
import { SidebarContext } from "../../context/SidebarContext";
import AdminSideNav from "../AdminSideNav";

const AdminLayout = () => {
  const { isCollapsed } = useContext(SidebarContext);
  
  console.log('AdminLayout rendering...'); // Debug log

  return (
    <div className="min-h-screen w-full text-white bg-[#1a1b2e] flex">
      <AdminSideNav />
      <div
        className={`flex-1 transition-all duration-300 ease-in-out ${
          isCollapsed ? "lg:ml-20" : "lg:ml-72"
        } w-full overflow-x-hidden`}
      >
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

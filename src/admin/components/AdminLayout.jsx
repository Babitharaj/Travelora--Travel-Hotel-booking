import React from "react";
import AdminHeader from "./AdminHeader";
import AdminSidebar from "./AdminSidebar";

const AdminLayout = ({ children }) => {
  return (
   

     <>
      {/* <AdminHeader />
      <div className="grid grid-cols-[1fr_3fr]">
        <AdminSidebar />
        <div className="mx-10">
          <div>
              {children}
          </div>
        </div>
      </div> */}

      <div className="flex">

      <AdminSidebar />

      <div className="flex-1 bg-gray-100 min-h-screen p-8">
        {children}
      </div>

    </div>

    </>
  );
};

export default AdminLayout;
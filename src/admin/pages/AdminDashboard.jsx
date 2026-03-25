import React from "react";
import AdminLayout from "../components/AdminLayout";


const AdminDashboard = () => {
  return (
    <AdminLayout>
<div>
  <h1 className="text-3xl font-bold mb-8">
        Admin Dashboard
      </h1>
</div>
      

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg text-gray-500">Total Resorts</h3>
          <p className="text-3xl font-bold text-cyan-500">25</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg text-gray-500">Total Users</h3>
          <p className="text-3xl font-bold text-cyan-500">120</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg text-gray-500">Bookings</h3>
          <p className="text-3xl font-bold text-cyan-500">75</p>
        </div>

      </div>

    </AdminLayout>
  );
};

export default AdminDashboard;
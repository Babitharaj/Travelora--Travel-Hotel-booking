import React from "react";
import { FaTachometerAlt, FaHotel, FaUsers, FaClipboardList } from "react-icons/fa";
import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <div className="w-64 bg-black text-white min-h-screen p-6">

      <h2 className="text-2xl font-bold mb-10 text-cyan-400">
        <Link to={'/'}>Travelora Admin</Link>
      </h2>

      <ul className="space-y-6">

        <li className="flex items-center gap-3 hover:text-cyan-400 cursor-pointer">
          <FaTachometerAlt /> Dashboard
        </li>

        <li className="flex items-center gap-3 hover:text-cyan-400 cursor-pointer">
          <FaHotel /> Resorts
        </li>

        <li className="flex items-center gap-3 hover:text-cyan-400 cursor-pointer">
          <FaUsers /> Users
        </li>

        <li className="flex items-center gap-3 hover:text-cyan-400 cursor-pointer">
          <FaClipboardList /> Bookings
        </li>

      </ul>
    </div>
  );
};

export default AdminSidebar;
import React from "react";
import AdminLayout from "../components/AdminLayout";


const AdminAddResort = () => {
  return (
    <AdminLayout>

      <h2 className="text-2xl font-bold mb-6">
        Add New Resort
      </h2>

      <form className="bg-white p-8 rounded-xl shadow grid gap-4">

        <input
          type="text"
          placeholder="Resort Name"
          className="border p-3 rounded"
        />

        <input
          type="text"
          placeholder="Location"
          className="border p-3 rounded"
        />

        <input
          type="number"
          placeholder="Price per Night"
          className="border p-3 rounded"
        />

        <input
          type="text"
          placeholder="Image URL"
          className="border p-3 rounded"
        />

        <textarea
          placeholder="Description"
          className="border p-3 rounded"
        ></textarea>

        <button className="bg-cyan-500 text-white py-3 rounded hover:bg-cyan-600">
          Add Resort
        </button>

      </form>

    </AdminLayout>
  );
};

export default AdminAddResort;
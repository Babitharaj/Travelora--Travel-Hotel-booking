import React, { useState } from "react";
import AdminLayout from "../components/AdminLayout";

const AdminManage = () => {
   const [manageResorts, setManageResorts] = useState(true);
  const [manageBookings, setManageBooking] = useState(false);
 
  const [manageUsers, setManageUsers] = useState(false);

  const resorts = [
    { id: 1, name: "Ocean Paradise", location: "Maldives", price: 12000 },
    { id: 2, name: "Bali Beach Resort", location: "Bali", price: 10000 },
  ];
    const users = [
    { id: 1, name: "John", email: "john@gmail.com" },
    { id: 2, name: "David", email: "david@gmail.com" },
  ];

    const bookings = [
    { id: 1, user: "John", resort: "Ocean Paradise", date: "2026-03-15" },
    { id: 2, user: "David", resort: "Bali Beach", date: "2026-03-20" },
  ];

  return (
    <AdminLayout>
      <div>
        <div className="text-center p-5 ">
          <buton
            className="p-3 ms-2 text-cyan-500 border cursor-pointer"
            onClick={() => {
              setManageResorts(true);
              setManageBooking(false);
              setManageUsers(false);
            }}
          >
            Manage Resorts
          </buton>

          <buton
            className="p-3 ms-2 text-cyan-500 border cursor-pointer"
            onClick={() => {
              setManageResorts(false);
              setManageBooking(true);
              setManageUsers(false);
            }}
          >
            Manage Bookings
          </buton>
          <buton
            className="p-3 ms-2 text-cyan-500 border cursor-pointer"
            onClick={() => {
              setManageResorts(false);
              setManageBooking(false);
              setManageUsers(true);
            }}
          >
            Manage Users
          </buton>
        </div>

        {manageResorts && (
          <div className="my-20">
            <h2 className="text-2xl text-center font-bold mb-6">Manage Resorts</h2>

            <table className="w-full bg-white shadow rounded-xl">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-3">Name</th>
                  <th>Location</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {resorts.map((resort) => (
                  <tr key={resort.id} className="text-center border-t">
                    <td className="p-3">{resort.name}</td>
                    <td>{resort.location}</td>
                    <td>₹{resort.price}</td>

                    <td className="space-x-2">
                      <button className="bg-blue-500 text-white px-3 py-1 rounded">
                        Edit
                      </button>

                      <button className="bg-red-500 text-white px-3 py-1 rounded">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {manageBookings && (
          <div className="my-20">
            <h2 className="text-2xl text-center font-bold mb-6">Manage Bookings</h2>

            <table className="w-full bg-white shadow rounded-xl">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-3">User</th>
                  <th>Resort</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id} className="text-center border-t">
                    <td className="p-3">{booking.user}</td>
                    <td>{booking.resort}</td>
                    <td>{booking.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

         {manageUsers && (
          <div className="my-20">
            <h2 className="text-2xl text-center font-bold mb-6">
        Manage Users
      </h2>

      <table className="w-full bg-white shadow rounded-xl">

        <thead className="bg-gray-200">
          <tr>
            <th className="p-3">Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {users.map((user) => (
            <tr key={user.id} className="text-center border-t">

              <td className="p-3">{user.name}</td>
              <td>{user.email}</td>

              <td>
                <button className="bg-red-500 text-white px-3 py-1 rounded">
                  Delete
                </button>
              </td>

            </tr>
          ))}

        </tbody>

      </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminManage;

import React from 'react'
import logo from "../../assets/images/Travel Pro Logo.png"
const AdminHeader = () => {
  return (
    <>
        <div className="flex justify-between items-center me-4 px-10">
            <img
          className="w-25"
          src={logo}
          alt=""
        />
        {/* <h1 className="text-3xl">Welcome Admin</h1> */}
        <button className='p-3 border-2 rounded-full'>Logout</button>
        </div>
    </>
  )
}

export default AdminHeader
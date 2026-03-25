
import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare } from "@fortawesome/free-regular-svg-icons";
import Header from "../components/Header";

import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";

import { Link } from "react-router-dom";


const Profile = () => {
   const [openModal, setOpenModal] = useState(false);

     
  const [showBookStatus, setShowBookStatus] = useState(false);
  const [showPurchase, setShowPurchase] = useState(false);

  return (
  
      <>
      <Header />
      <div>
        <div className="profilePicholder bg-cyan-900 h-90"></div>
        {/* <div className="profilePic rounded-full bg-white">
          <img
            className="rounded-full w-28"
            src=""
            alt=""
          />
        </div> */}
        <div className="">
          <div className="pt-30 flex justify-between ps-35 pe-15 pb-5">
            <h1 className="text-4xl">Name</h1>
            <button
              onClick={() => setOpenModal(true)}
              className="text-cyan-500 p-3 border rounded-2xl cursor-pointer"
            >
              <FontAwesomeIcon icon={faPenToSquare} /> Edit
            </button>
          </div>
          <div className="text-justify ps-31 pe-15 pb-3">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum totam illo voluptatibus fugiat dolorem adipisci consectetur incidunt et. Tempore omnis quo, nulla quibusdam necessitatibus alias earum pariatur ratione similique esse?</p>
          </div>
        </div>
        <div>
          <div className="text-center p-5 ">
          
            <buton
              className="p-3 ms-2 text-cyan-500 border cursor-pointer"
              onClick={() => {
                setShowBookStatus(true);
               
                setShowPurchase(false);
              }}
            >
              Booking History
            </buton>
           <Link to={'/wishlist'}>
           <buton
              className="p-3 ms-2 text-cyan-500 border cursor-pointer"
              onClick={() => {
                setShowPurchase(true);
                setShowBookStatus(false);
                
              }}
            >
              Wishlist
            </buton>
             </Link>
          </div>

        
          {showBookStatus && (
            <div className="mx-20">
            Booking History
            </div>
          )}
          {showPurchase &&  <div className="mx-20">
           wishlist
            </div>}
        </div>
      </div>
      <Modal dismissible show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader>Edit Profile</ModalHeader>
        <ModalBody>
          <div className="space-y-6">
            <div className="text-center p-3">
              <div className="flex justify-center mb-3">
                <label htmlFor="pro">
                  <img
                    className="w-50 rounded-full"
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK1ESFeg8YSadLh7Qagm1QUTODIn1rFnwVYA&s"
                    alt=""
                  />
                  <input
                   
                    type="file"
                    name=""
                    id="pro"
                    hidden
                  />
                </label>
              </div>
              <div>
                <input
                
                  type="text"
                  placeholder="Name"
                  className="w-md rounded-sm px-4 py-3 mb-2 bg-gray-300 text-gray-600"
                />
              </div>
              <div>
                <input
                  
                  type="password"
                  placeholder="Current Password"
                  className="w-md rounded-sm px-4 py-3 mb-2 bg-gray-300 text-gray-600"
                />
              </div>
              <div>
                <input
                  type="pasword"
                 
                  placeholder="New Password"
                  className="w-md rounded-sm px-4 py-3 mb-2 bg-gray-300 text-gray-600"
                />
              </div>
              <div>
                <textarea
                 
                  name="bio"
                  id="bio"
                  placeholder="Bio"
                  className="w-md rounded-sm px-4 py-3 mb-2 bg-gray-300 text-gray-600"
                  rows={3}
                ></textarea>
              </div>
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button onClick={() => setOpenModal(false)}>Close</Button>
          <Button>Edit</Button>
        </ModalFooter>
      </Modal>
        <section className="min-h-screen bg-gray-100 py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-8">

        {/* Profile Header */}
        <div className="flex items-center gap-6 mb-8">
          <img
            src="https://i.pravatar.cc/150"
            alt="profile"
            className="w-24 h-24 rounded-full"
          />

          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              John Doe
            </h2>
            <p className="text-gray-500">john@example.com</p>
          </div>
        </div>

        {/* Profile Info */}
        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label className="text-sm text-gray-600">Full Name</label>
            <input
              type="text"
              className="w-full border p-3 rounded-lg mt-1"
              value="John Doe"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              className="w-full border p-3 rounded-lg mt-1"
              value="john@example.com"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Phone</label>
            <input
              type="text"
              className="w-full border p-3 rounded-lg mt-1"
              value="+91 9876543210"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Location</label>
            <input
              type="text"
              className="w-full border p-3 rounded-lg mt-1"
              value="Kerala, India"
            />
          </div>

        </div>

        {/* Button */}
        <button className="mt-6 bg-cyan-500 text-white px-6 py-3 rounded-lg hover:bg-cyan-600">
          Update Profile
        </button>

      </div>
    </section>
    </>
  );
};

export default Profile;
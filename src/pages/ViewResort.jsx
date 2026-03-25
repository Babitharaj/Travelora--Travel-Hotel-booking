
import React from "react";


import Header from "../components/Header";
import { Datepicker } from "flowbite-react";

import resortImg from '../assets/images/resorts/res13.webp'

const ViewResort = () => {
  return (
    <>
    <Header/>
     <section className="bg-gray-100 py-12 px-6 min-h-screen my-10">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg ">

        {/* Resort Image */}
        <img
          src={resortImg}
          alt="Resort"
          className="w-md h-80 object-cover"
        />

        <div className="p-8">

          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Paradise Beach Resort
          </h2>

          <p className="text-gray-500 mb-4">
            📍 Kuttikanam
          </p>
        

          <p className="text-gray-600 mb-6">
            Enjoy luxury beachside living with stunning ocean views,
            premium rooms, spa services, and unforgettable experiences.
          </p>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-100 p-4 rounded-lg">🏊 Swimming Pool</div>
            <div className="bg-gray-100 p-4 rounded-lg">🍽 Restaurant</div>
            <div className="bg-gray-100 p-4 rounded-lg">🌅 Sea View</div>
          </div>

          {/* Price + Button */}
          <div className="flex justify-between items-center">
            <h3 className="text-2xl font-bold text-cyan-600">
              ₹12,000 / night
            </h3>

            <Datepicker />

            <button className="bg-cyan-500 text-white px-6 py-3 rounded-lg hover:bg-cyan-600">
              Book Now
            </button>
          </div>

        </div>
      </div>
    </section>
    </>
   
  );
};

export default ViewResort;
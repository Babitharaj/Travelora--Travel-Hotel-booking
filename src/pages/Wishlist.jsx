import React from "react";
import { FaHeart } from "react-icons/fa";
import Header from "../components/Header";

const wishlist = [
  {
    id: 1,
    name: "Ocean Paradise Resort",
    location: "Maldives",
    price: 12000,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d",
  },
  {
    id: 2,
    name: "Mountain Escape Resort",
    location: "Switzerland",
    price: 15000,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
  },
  {
    id: 3,
    name: "Bali Beach Resort",
    location: "Bali",
    price: 10000,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
  },
];

const Wishlist = () => {
  return (
    <>
    <Header/>
     <section className="min-h-screen  py-16 px-6 mt-20">
      <div className="max-w-7xl mx-auto">

        {/* Page Title */}
        <h2 className="text-3xl md:text-4xl font-bold mb-10">
          My <span className="text-cyan-500">Wishlist</span>
        </h2>

        {/* Wishlist Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {wishlist.map((resort) => (
            <div
              key={resort.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
            >

              {/* Image */}
              <div className="relative">
                <img
                  src={resort.image}
                  alt={resort.name}
                  className="h-56 w-full object-cover"
                />

                {/* Heart Icon */}
                <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow">
                  <FaHeart className="text-red-500" />
                </button>
              </div>

              {/* Content */}
              <div className="p-5">

                <h3 className="text-xl font-semibold">
                  {resort.name}
                </h3>

                <p className="text-gray-500 mb-2">
                  📍 {resort.location}
                </p>

                <p className="text-cyan-600 font-bold mb-4">
                  ₹{resort.price} / night
                </p>

                <div className="flex gap-3">

                  <button className="bg-cyan-500 text-white px-4 py-2 rounded-lg hover:bg-cyan-600">
                    View Resort
                  </button>

                  <button className="border border-red-500 text-red-500 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition">
                    Remove
                  </button>

                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
    </>
   
  );
};

export default Wishlist;
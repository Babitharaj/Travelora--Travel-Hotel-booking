import React from "react";
import Header from "../components/Header";

const Contact = () => {
  return (
    <>
    <Header/>
    <section className="min-h-screen bg-gray-100 py-16 px-6 my-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

        {/* Contact Info */}
        <div>
          <h2 className="text-4xl font-bold mb-6 text-gray-800">
            Contact Us
          </h2>

          <p className="text-gray-600 mb-6">
            Have questions about booking resorts or travel packages?
            Our team is ready to help you plan your perfect trip.
          </p>

          <div className="space-y-4 text-gray-700">
            <p>📍 Location: Kerala, India</p>
            <p>📞 Phone: +91 9876543210</p>
            <p>📧 Email: support@travelgo.com</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 rounded-xl shadow">
          <form className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-cyan-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-cyan-500"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-cyan-500"
            ></textarea>

            <button className="w-full bg-cyan-500 text-white py-3 rounded-lg hover:bg-cyan-600">
              Send Message
            </button>

          </form>
        </div>

      </div>
    </section>
    </>
    
  );
};

export default Contact;
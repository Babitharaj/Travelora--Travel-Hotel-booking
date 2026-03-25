import React, { useState } from "react";
import Header from "../components/Header";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <>
    <Header/>
    <div>
  <div className="mt-20 min-h-screen flex items-center justify-center bg-gray-100 px-4">
      
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8">

        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          {isLogin ? "Login" : "Register"}
        </h2>

        {/* Form */}
        <form className="space-y-4">

          {/* Name (Register only) */}
          {!isLogin && (
            <div>
              <label className="text-sm text-gray-600">Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          )}

          {/* Email */}
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-600">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          {/* Register extra field */}
          {!isLogin && (
            <div>
              <label className="text-sm text-gray-600">Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm password"
                className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          )}

          {/* Button */}
          <button
            className="w-full bg-cyan-500 text-white py-3 rounded-lg hover:bg-cyan-600 transition"
          >
            {isLogin ? "Login" : "Register"}
          </button>

        </form>

        {/* Toggle Section */}
        <div className="text-center mt-6 text-sm">
          {isLogin ? (
            <>
              Don't have an account?{" "}
              <button
                onClick={() => setIsLogin(false)}
                className="text-cyan-500 font-semibold hover:underline"
              >
                Register
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => setIsLogin(true)}
                className="text-cyan-500 font-semibold hover:underline"
              >
                Login
              </button>
            </>
          )}
        </div>

      </div>
    </div>
    </div>
   
    </>
   
  );
};

export default Auth;
// components/LoginForm.jsx
"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
   
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }
    else{
      router.push('/dashboard')
    }
    setError("");
    // onSubmit({ email, password });
  };

  return (
     <div className="flex flex-col items-center  min-h-screen bg-white mt-8 lg:mt-10">
      {/* Logo */}
      <div className="mb-6">
        <h2 className="text-5xl font-medium text-black">
          pr.
          <span className=" bg-[url('/pictures/gold.png')] bg-cover bg-center text-transparent bg-clip-text">
            eqt.
          </span>
        </h2>
      </div>

      {/* Login Card */}
      <div className="bg-white border rounded-lg shadow-sm w-full max-w-md p-8">
        <h2 className="text-2xl font-medium mb-2 text-gray-900">Login</h2>
        <p className="text-gray-600 mb-6">
          Enter your email below to login to your account
        </p>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-gray-800 mb-1 font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 text-black rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-500"
              placeholder="m@example"
              required
            />
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between mb-1">
              <label className="text-gray-800 font-medium">Password</label>
              <a href="#" className="text-sm text-gray-600 hover:underline">
                Forgot your password?
              </a>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 text-black rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-500"
              placeholder="Enter your password"
              required
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-[#C9A74E] text-white py-3 rounded-lg text-lg font-semibold hover:bg-[#b18e40] transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;

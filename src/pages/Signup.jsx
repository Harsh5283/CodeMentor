import React, { useState } from "react";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  return (
    <div className="min-h-screen bg-[#f8f9fd] flex items-center justify-center">
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 rounded-3xl shadow-2xl overflow-hidden bg-white">
        {/* Left Gradient Panel */}
        <div className="hidden md:block bg-gradient-to-b from-white to-[#b19fff] p-0 min-h-[600px]">
          {/* Empty gradient hero for branding or illustration */}
        </div>
        {/* Right Signup Form */}
        <div className="flex flex-col justify-center px-8 py-14">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">
            Get Started with <br />
            CodeMentor
          </h1>
          <p className="text-gray-500 mb-7 text-base">
            Create your account to unlock your full potential.
          </p>
          <form className="space-y-5">
            <div>
              <label className="block text-gray-600 text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                placeholder="Name"
                value={form.name}
                onChange={e=>setForm(f=>({...f, name: e.target.value}))}
                className="w-full rounded-xl border border-gray-300 px-5 py-3 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#b19fff] text-base"
                autoComplete="name"
              />
            </div>
            <div>
              <label className="block text-gray-600 text-sm font-medium mb-1">Email Address</label>
              <input
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={e=>setForm(f=>({...f, email: e.target.value}))}
                className="w-full rounded-xl border border-gray-300 px-5 py-3 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#b19fff] text-base"
                autoComplete="email"
              />
            </div>
            <div>
              <label className="block text-gray-600 text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={e=>setForm(f=>({...f, password: e.target.value}))}
                className="w-full rounded-xl border border-gray-300 px-5 py-3 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#b19fff] text-base"
                autoComplete="new-password"
              />
            </div>
            <div>
              <label className="block text-gray-600 text-sm font-medium mb-1">Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm Password"
                value={form.confirm}
                onChange={e=>setForm(f=>({...f, confirm: e.target.value}))}
                className="w-full rounded-xl border border-gray-300 px-5 py-3 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#b19fff] text-base"
                autoComplete="new-password"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#7b3fff] to-[#b19fff] hover:from-[#6b34ea] hover:to-[#a18ff8] text-white text-lg font-semibold py-4 mt-2 transition mb-3"
            >
              Create Account
            </button>
          </form>
          <div className="my-6 flex items-center">
            <hr className="flex-1 border-gray-200" />
            <span className="mx-4 text-gray-400 text-sm tracking-widest">OR CONTINUE WITH</span>
            <hr className="flex-1 border-gray-200" />
          </div>
          {/* Google Signup Button */}
          <button
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white py-4 text-base font-semibold text-gray-900 hover:bg-gray-100 transition mb-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M21.6 12.2c0-.8-.1-1.5-.2-2.2h-9.4v3.8h5.7c-.2 1.2-.9 2.3-2 3v2.4h3.2c1.9-1.8 3-4.5 3-7z"
              />
              <path
                fill="#34A853"
                d="M12 22c2.5 0 4.6-.8 6.2-2.2l-3.2-2.4c-.9.6-2 .9-3 .9-2.3 0-4.2-1.5-4.9-3.6h-3v2.2C5.1 20.5 8.3 22 12 22z"
              />
              <path
                fill="#FBBC05"
                d="M7.1 14.7c-.2-.7-.3-1.4-.3-2.1s.1-1.4.3-2.1V8.3h-3C3.3 9.5 3 10.7 3 12s.3 2.5.8 3.7l3.3-2.6z"
              />
              <path
                fill="#EA4335"
                d="M12 7.3c1.3 0 2.5.4 3.4 1.2l2.5-2.5C16.6 4.7 14.5 4 12 4 8.3 4 5.1 5.5 3 7.7l3 2.4c.7-2.1 2.6-3.6 4.9-3.6z"
              />
            </svg>
            Continue with Google
          </button>
          {/* Already have account */}
          <div className="mt-3 text-gray-500 text-sm text-center">
            Already have an account?{" "}
            <a href="#" className="text-[#7b3fff] font-medium underline hover:text-[#b19fff]">
              Log In
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

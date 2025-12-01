import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';
import { signupUser, setAuthToken } from '../services/api';
import signupImg from '../assets/undraw_ai-response_gaip.svg';
import { useAuth } from '../context/Authcontext.jsx';

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  // Use the dark mode context hook
  const { darkMode, toggleDarkMode } = useDarkMode();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();

  return (
    <div className="min-h-screen bg-[#f8f9fd] dark:bg-gray-900 flex items-center justify-center relative">
      {/* Dark Mode Toggle Button - Positioned at top right */}
      <button 
        onClick={toggleDarkMode}
        type="button"
        className="absolute top-6 right-6 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors z-10"
        aria-label="Toggle dark mode"
      >
        {darkMode ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6 text-yellow-400"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6 text-gray-700"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
            />
          </svg>
        )}
      </button>

      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 rounded-3xl shadow-2xl overflow-hidden bg-white dark:bg-gray-800">
        {/* Left Gradient Panel with illustration */}
        <div className="hidden md:flex items-center justify-center bg-gradient-to-b from-white to-[#b19fff] dark:from-gray-800 dark:to-purple-900 p-6 min-h-[600px]">
          <img src={signupImg} alt="Signup illustration" className="max-w-[85%] h-auto" />
        </div>
        {/* Right Signup Form */}
        <div className="flex flex-col justify-center px-8 py-14">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2 leading-tight">
            Get Started with <br />
            CodeMentor
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mb-7 text-base">
            Create your account to unlock your full potential.
          </p>
          <form className="space-y-5" onSubmit={async (e) => {
            e.preventDefault();
            setError('');
            if (form.password !== form.confirm) {
              setError('Passwords do not match');
              return;
            }
            try {
              setLoading(true);
              const data = await signupUser({ name: form.name, email: form.email, password: form.password });
              setLoading(false);
              // If backend returned a token and user, log the user in immediately
              if (data && data.token) {
                setAuthToken(data.token);
                login(data.user, data.token);
                // after signup, redirect to landing page (show authenticated navbar)
                navigate('/');
                return;
              }
              // Otherwise redirect to login
              navigate('/login');
            } catch (err) {
              setLoading(false);
              setError(err.message || 'Signup failed');
            }
          }}>
            <div>
              <label className="block text-gray-600 dark:text-gray-300 text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                placeholder="Name"
                value={form.name}
                onChange={e=>setForm(f=>({...f, name: e.target.value}))}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 px-5 py-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#b19fff] dark:focus:ring-purple-500 text-base"
                autoComplete="name"
              />
            </div>
            <div>
              <label className="block text-gray-600 dark:text-gray-300 text-sm font-medium mb-1">Email Address</label>
              <input
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={e=>setForm(f=>({...f, email: e.target.value}))}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 px-5 py-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#b19fff] dark:focus:ring-purple-500 text-base"
                autoComplete="email"
              />
            </div>
            <div>
              <label className="block text-gray-600 dark:text-gray-300 text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={e=>setForm(f=>({...f, password: e.target.value}))}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 px-5 py-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#b19fff] dark:focus:ring-purple-500 text-base"
                autoComplete="new-password"
              />
            </div>
            <div>
              <label className="block text-gray-600 dark:text-gray-300 text-sm font-medium mb-1">Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm Password"
                value={form.confirm}
                onChange={e=>setForm(f=>({...f, confirm: e.target.value}))}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 px-5 py-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#b19fff] dark:focus:ring-purple-500 text-base"
                autoComplete="new-password"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-[#7b3fff] to-[#b19fff] hover:from-[#6b34ea] hover:to-[#a18ff8] dark:from-purple-600 dark:to-purple-500 dark:hover:from-purple-700 dark:hover:to-purple-600 text-white text-lg font-semibold py-4 mt-2 transition mb-3 disabled:opacity-60"
            >
              {loading ? 'Creating...' : 'Create Account'}
            </button>
            {error && <div className="text-red-500 text-sm">{error}</div>}
          </form>
          <div className="my-6 flex items-center">
            <hr className="flex-1 border-gray-200 dark:border-gray-600" />
            <span className="mx-4 text-gray-400 dark:text-gray-500 text-sm tracking-widest">OR CONTINUE WITH</span>
            <hr className="flex-1 border-gray-200 dark:border-gray-600" />
          </div>
          {/* Google Signup Button */}
          <button
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 py-4 text-base font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-600 transition mb-2"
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
          <div className="mt-3 text-gray-500 dark:text-gray-400 text-sm text-center">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="text-[#7b3fff] dark:text-purple-400 font-medium underline hover:text-[#b19fff] dark:hover:text-purple-300"
            >
              Log In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

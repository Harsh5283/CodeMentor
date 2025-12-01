import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';
import { loginUser, setAuthToken } from '../services/api';
import loginImg from '../assets/undraw_authentication_1evl.svg';
import { useAuth } from '../context/Authcontext.jsx';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const goToSignup = () => navigate('/signup');
  
  // Use the dark mode context hook
  const { darkMode, toggleDarkMode } = useDarkMode();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      setLoading(true);
      const data = await loginUser({ email, password });
      setLoading(false);
      if (data && data.token) {
        setAuthToken(data.token);
        login(data.user || { name: 'User' }, data.token);
      }
      // After successful login, redirect to landing page
      navigate('/');
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Login failed');
    }
  };
  return (
    <div className="min-h-screen bg-[#f8f9fd] dark:bg-gray-900 flex flex-col">
      {/* Header */}
      <header className="px-8 py-6 flex justify-between items-center bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700">
        <span className="text-[1.7rem] font-bold text-[#4f27ce] dark:text-[#a389db]">CodeMentor</span>
        
        {/* Dark Mode Toggle Button */}
        <button 
          onClick={toggleDarkMode}
          type="button"
          className="p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
          aria-label="Toggle dark mode"
        >
          {darkMode ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5 text-yellow-400"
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
              className="w-5 h-5 text-gray-700"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
              />
            </svg>
          )}
        </button>
      </header>

      {/* Content */}
      <main className="flex flex-1 items-stretch">
        {/* Left Side Block with illustration */}
        <section className="w-1/2 min-h-full bg-[#d4cbe1] dark:bg-gradient-to-b dark:from-purple-900 dark:to-purple-800 flex flex-col justify-center items-center text-center px-4">
          <div className="max-w-lg mx-auto flex flex-col items-center">
            <img src={loginImg} alt="Authentication illustration" className="mb-6 max-w-[80%] h-auto" />
            <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
              Unlock Your Interview Potential
            </h1>
            <p className="text-lg text-white opacity-90 max-w-md mx-auto">
              Prepare, practice, and ace your next technical interview with CodeMentor.
            </p>
          </div>
        </section>

        {/* Right: Login Form */}
        <section className="w-1/2 min-h-full bg-[#f8f9fd] dark:bg-gray-900 flex flex-col justify-center px-4">
          <div className="max-w-md mx-auto w-full">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 mt-2">Welcome Back!</h2>
            <p className="text-gray-400 dark:text-gray-500 mb-4">Log in to continue your journey.</p>
            <form className="space-y-5 mb-2" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 px-5 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#a389db] dark:focus:ring-[#8959d1] text-base"
                autoComplete="email"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 px-5 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#a389db] dark:focus:ring-[#8959d1] text-base"
                autoComplete="current-password"
              />
              <div className="flex justify-end">
                <a href="#" className="text-[#11aac3] dark:text-[#4db8d1] text-sm hover:underline font-medium">
                  Forgot password?
                </a>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#a389db] hover:bg-[#8959d1] dark:bg-[#8959d1] dark:hover:bg-[#7548c0] text-white text-lg font-semibold py-4 mt-2 transition disabled:opacity-60"
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
              {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
            </form>
            <div className="my-3 flex items-center">
              <hr className="flex-1 border-gray-200 dark:border-gray-700" />
              <span className="mx-4 text-gray-400 dark:text-gray-500 text-sm">OR</span>
              <hr className="flex-1 border-gray-200 dark:border-gray-700" />
            </div>
            {/* Google Login Button */}
            <button
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 py-4 text-base font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition"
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
            <div className="mt-8 text-center text-gray-400 dark:text-gray-500 text-sm">
              Don&apos;t have an account?{" "}
              <a href="#" onClick={goToSignup} className="text-[#4f27ce] dark:text-[#a389db] font-medium underline hover:text-[#6f42c1] dark:hover:text-[#b89fe8]">
                Sign up
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

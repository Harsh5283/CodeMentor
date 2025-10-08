import React, { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen bg-[#f8f9fd] flex flex-col">
      {/* Header */}
      <header className="px-8 py-6 flex justify-between items-center bg-white border-b border-gray-100">
        <span className="text-[1.7rem] font-bold text-[#4f27ce]">CodeMentor</span>
        <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
          </svg>
        </button>
      </header>

      {/* Content */}
      <main className="flex flex-1 items-stretch">
        {/* Left Side Block */}
        <section className="w-1/2 min-h-full bg-[#d4cbe1] flex flex-col justify-center items-center text-center px-4">
          <div className="max-w-lg mx-auto">
            <h1 className="text-4xl font-bold text-white mb-6 leading-tight">
              Unlock Your Interview Potential
            </h1>
            <p className="text-lg text-white opacity-90 max-w-md mx-auto">
              Prepare, practice, and ace your next technical interview with CodeMentor.
            </p>
          </div>
        </section>

        {/* Right: Login Form */}
        <section className="w-1/2 min-h-full bg-[#f8f9fd] flex flex-col justify-center px-4">
          <div className="max-w-md mx-auto w-full">
            <h2 className="text-3xl font-bold text-gray-900 mb-2 mt-2">Welcome Back!</h2>
            <p className="text-gray-400 mb-4">Log in to continue your journey.</p>
            <form className="space-y-5 mb-2">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-5 py-4 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#a389db] text-base"
                autoComplete="email"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-5 py-4 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#a389db] text-base"
                autoComplete="current-password"
              />
              <div className="flex justify-end">
                <a href="#" className="text-[#11aac3] text-sm hover:underline font-medium">
                  Forgot password?
                </a>
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#a389db] hover:bg-[#8959d1] text-white text-lg font-semibold py-4 mt-2 transition"
              >
                Login
              </button>
            </form>
            <div className="my-3 flex items-center">
              <hr className="flex-1 border-gray-200" />
              <span className="mx-4 text-gray-400 text-sm">OR</span>
              <hr className="flex-1 border-gray-200" />
            </div>
            {/* Google Login Button */}
            <button
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white py-4 text-base font-semibold text-gray-900 hover:bg-gray-100 transition"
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
            <div className="mt-8 text-center text-gray-400 text-sm">
              Don&apos;t have an account?{" "}
              <a href="#" className="text-[#4f27ce] font-medium underline hover:text-[#6f42c1]">
                Sign up
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

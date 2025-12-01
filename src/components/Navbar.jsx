import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext.jsx';
import { useAuth } from '../context/Authcontext.jsx';

export default function Navbar() {
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useDarkMode();
  const { isAuthenticated, user, logout, updateUser } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const fileRef = useRef(null);

  const handleLogout = () => {
    // close any open menus first
    setMenuOpen(false);
    setMobileOpen(false);
    logout();
    navigate('/');
  };

  const onAvatarClick = () => {
    if (!isAuthenticated) navigate('/login');
    else setMenuOpen(v => !v);
  };

  const triggerFile = () => fileRef.current?.click();

  const onFile = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    // For demo: read as data URL and store in user.profilePic
    const reader = new FileReader();
    reader.onload = () => {
      updateUser({ profilePic: reader.result });
    };
    reader.readAsDataURL(f);
  };

  const initials = (user?.name || 'U').split(' ').map(n => n[0]).slice(0,2).join('');

  return (
    <header className="sticky top-0 z-50 bg-white/60 dark:bg-gray-900/60 backdrop-blur border-b border-gray-200/50 dark:border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-600 dark:bg-blue-500 flex items-center justify-center shadow-sm">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M3 12h18M3 6h18M3 18h18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="font-semibold text-lg text-gray-900 dark:text-white">CodeMentor</span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {!isAuthenticated ? (
              <>
                <a href="/" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600">Home</a>
                <a href="/#about" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600">About Us</a>
                <a href="/#contact" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600">Contact Us</a>
              </>
            ) : (
              <>
                <Link to="/" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600">Home</Link>
                <Link to="/dashboard" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600">Dashboard</Link>
                <Link to="/quiz" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600">Quiz</Link>
                <Link to="/chatbot" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600">Chatbot</Link>
                <Link to="/resume-analyser" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600">Resume Analyzer</Link>
              </>
            )}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleDarkMode}
              type="button"
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-yellow-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25M12 18.75V21M4.222 4.222l1.591 1.591M18.187 18.187l1.591 1.591M1 12h2.25M20.75 12H23M4.222 19.778l1.591-1.591M18.187 5.813l1.591-1.591" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-700 dark:text-gray-200" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                </svg>
              )}
            </button>

            {/* Auth / Avatar area */}
            {!isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-3">
                <button onClick={() => navigate('/login')} className="px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition">Login</button>
                <button onClick={() => navigate('/signup')} className="px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition">Signup</button>
              </div>
            ) : (
              <div className="relative">
                <button onClick={onAvatarClick} className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-sm font-medium text-gray-800 dark:text-gray-100 overflow-hidden">
                  {user?.profilePic ? (
                    <img src={user.profilePic} alt="avatar" className="w-full h-full object-cover" />
                  ) : (
                    <span>{initials}</span>
                  )}
                </button>

                {menuOpen && isAuthenticated && (
                  <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-gray-800 rounded-md shadow-lg ring-1 ring-black/5 dark:ring-white/10">
                    <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">Profile</Link>
                    <button onClick={() => { handleLogout(); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">Logout</button>
                  </div>
                )}
              </div>
            )}

            <button onClick={() => setMobileOpen(v => !v)} className="md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" aria-expanded={mobileOpen} aria-label="Toggle navigation">
              <svg className="w-6 h-6 text-gray-700 dark:text-gray-200" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                {!mobileOpen ? (
                  <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                ) : (
                  <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200/50 dark:border-gray-800/50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
          <div className="px-4 pt-4 pb-6 space-y-3">
            {!isAuthenticated ? (
              <>
                <a href="/" className="block text-gray-700 dark:text-gray-200 font-medium">Home</a>
                <a href="/#about" className="block text-gray-700 dark:text-gray-200 font-medium">About Us</a>
                <a href="/#contact" className="block text-gray-700 dark:text-gray-200 font-medium">Contact Us</a>

                <div className="pt-3 border-t border-gray-200/50 dark:border-gray-800/50"></div>

                <div className="space-y-2">
                  <button onClick={() => { setMobileOpen(false); navigate('/login'); }} className="w-full text-left px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700">Login</button>
                  <button onClick={() => { setMobileOpen(false); navigate('/signup'); }} className="w-full text-left px-4 py-2 rounded-lg bg-blue-600 text-white">Signup</button>
                </div>
              </>
            ) : (
              <>
                <Link to="/" className="block text-gray-700 dark:text-gray-200 font-medium">Home</Link>
                <Link to="/dashboard" className="block text-gray-700 dark:text-gray-200 font-medium">Dashboard</Link>
                <Link to="/quiz" className="block text-gray-700 dark:text-gray-200 font-medium">Quiz</Link>
                <Link to="/chatbot" className="block text-gray-700 dark:text-gray-200 font-medium">Chatbot</Link>

                <div className="pt-3 border-t border-gray-200/50 dark:border-gray-800/50"></div>

                <div className="space-y-2">
                  <button onClick={() => { setMobileOpen(false); navigate('/profile'); }} className="w-full text-left px-4 py-2 rounded-lg">Profile</button>
                  <button onClick={() => { setMobileOpen(false); handleLogout(); }} className="w-full text-left px-4 py-2 rounded-lg">Logout</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

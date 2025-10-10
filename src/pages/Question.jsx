import React, { useState } from "react";
import { useDarkMode } from '../context/DarkModeContext';
import { useLocation, useNavigate } from 'react-router-dom';

const questions = [
  "Explain the difference between HTML, CSS, and JavaScript.",
  "What is the DOM and how does it work?",
  "Describe the concept of responsive design.",
  "What are the different types of CSS selectors?",
  "How do you handle events in JavaScript?",
  "Explain the concept of closures in JavaScript.",
  "What is AJAX and how is it used?",
  "Describe the difference between == and === in JavaScript.",
  "How do you optimize website performance?",
];

const Question = () => {
  const [openIndex, setOpenIndex] = useState(null);
  
  // Use app-wide dark mode context
  const { darkMode, toggleDarkMode } = useDarkMode();
  const location = useLocation();
  const selectedRole = location?.state?.role || 'Web Developer';
  const navigate = useNavigate();

  const goToChatbot = () => {
    // Log for debugging; will show in browser console when clicked
    // eslint-disable-next-line no-console
    console.log('Question: Start Practicing clicked — navigating to /chatbot with role:', selectedRole);
    navigate('/chatbot', { state: { role: selectedRole } });
  };

  const toggle = (idx) => {
    setOpenIndex(idx === openIndex ? null : idx);
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Sticky Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 dark:bg-blue-500 w-8 h-8 flex items-center justify-center rounded-lg">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
              </svg>
            </div>
            <span className="font-bold text-lg text-gray-900 dark:text-white tracking-tight">CodeMentor</span>
          </div>
          <nav className="flex space-x-8 text-sm font-medium text-gray-700 dark:text-gray-300">
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Dashboard</a>
            <a href="#" className="text-blue-600 dark:text-blue-400 font-semibold">Practice</a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Interview Prep</a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Community</a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Career Paths</a>
          </nav>
          <div className="flex items-center gap-4">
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
            <span className="w-8 h-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-full font-semibold text-gray-700 dark:text-gray-300"> 
              <img src="https://randomuser.me/api/portraits/women/1.jpg" alt="profile" className="w-8 h-8 rounded-full object-cover"/>
            </span>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="max-w-6xl px-6 mx-auto py-12 flex flex-col lg:flex-row gap-10 items-start">
        {/* Left (Accordion questions) */}
        <section className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-7">
            {selectedRole} Interview Questions
          </h1>
          <div className="flex flex-col gap-4">
            {questions.map((q, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm dark:shadow-lg">
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex justify-between items-center px-6 py-5 text-left focus:outline-none font-medium text-gray-800 dark:text-gray-200"
                >
                  <span>{q}</span>
                  <span>
                    <svg
                      className={`w-5 h-5 transition-transform duration-300 ${openIndex === idx ? "rotate-180" : ""} text-gray-600 dark:text-gray-400`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                {openIndex === idx && (
                  <div className="px-6 pb-5 pt-2 text-gray-600 dark:text-gray-400 text-sm">
                    Sample answer goes here. You can replace this with actual answer content.
                  </div>
                )}
              </div>
            ))}
            {/* More Questions Button */}
            <button className="w-fit self-center bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg mt-4 shadow transition">
              More Questions
            </button>
          </div>
        </section>

        {/* Right (CTA/Assistant Card) */}
        <aside className="w-full lg:w-[350px]">
          <div className="rounded-2xl shadow-lg bg-gradient-to-br from-[#f0eceb] to-[#d4cbe1] dark:from-purple-900 dark:to-purple-800 p-8 flex flex-col items-center text-center">
            {/* Assistant Illustration */}
            <div className="mb-5 relative w-32 h-32 rounded-full overflow-hidden bg-white dark:bg-gray-700 shadow">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=ai-assistant"
                alt="AI Assistant"
                className="w-full h-full object-cover"
              />
              {/* Mask for privacy: remove or adjust as needed */}
              <div className="absolute inset-0 bg-gray-400 dark:bg-gray-600 opacity-60" />
            </div>
            <h2 className="font-bold text-xl text-gray-900 dark:text-white mb-2">AI Assistant</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6 text-sm">
              Get personalized practice tips and feedback from our AI assistant.
            </p>
            <button
              type="button"
              onClick={goToChatbot}
              className="bg-violet-600 hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-600 text-white font-semibold px-5 py-3 rounded-lg shadow transition"
              data-testid="question-start-practicing"
            >
              Start Practicing
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default Question;

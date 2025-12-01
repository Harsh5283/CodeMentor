import React, { useState } from "react";
import { useDarkMode } from '../context/DarkModeContext';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from "../components/Navbar";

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
      <Navbar />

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

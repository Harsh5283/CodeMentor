import React, { useState } from "react";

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

  const toggle = (idx) => {
    setOpenIndex(idx === openIndex ? null : idx);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Sticky Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 w-8 h-8 flex items-center justify-center rounded-lg">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
              </svg>
            </div>
            <span className="font-bold text-lg text-gray-900 tracking-tight">CodeMentor</span>
          </div>
          <nav className="flex space-x-8 text-sm font-medium text-gray-700">
            <a href="#" className="hover:text-blue-600">Dashboard</a>
            <a href="#" className="text-blue-600 font-semibold">Practice</a>
            <a href="#" className="hover:text-blue-600">Interview Prep</a>
            <a href="#" className="hover:text-blue-600">Community</a>
            <a href="#" className="hover:text-blue-600">Career Paths</a>
          </nav>
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors">
              {/* Theme icon */}
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="5"/>
                <path d="M12 1v2m0 18v2m8-10h2m-18 0H1m16.95 7.05l1.414-1.414M6.05 6.05 4.636 4.636m0 14.728 1.414-1.414M17.95 6.05l1.414-1.414"/>
              </svg>
            </button>
            <span className="w-8 h-8 bg-gray-200 flex items-center justify-center rounded-full font-semibold text-gray-700"> 
              <img src="https://randomuser.me/api/portraits/women/1.jpg" alt="profile" className="w-8 h-8 rounded-full object-cover"/>
            </span>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="max-w-6xl px-6 mx-auto py-12 flex flex-col lg:flex-row gap-10 items-start">
        {/* Left (Accordion questions) */}
        <section className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 mb-7">
            Web Developer Interview Questions
          </h1>
          <div className="flex flex-col gap-4">
            {questions.map((q, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm">
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex justify-between items-center px-6 py-5 text-left focus:outline-none font-medium text-gray-800"
                >
                  <span>{q}</span>
                  <span>
                    <svg
                      className={`w-5 h-5 transition-transform duration-300 ${openIndex === idx ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                {openIndex === idx && (
                  <div className="px-6 pb-5 pt-2 text-gray-600 text-sm">
                    {/* Placeholder for answer */}
                    Sample answer goes here. You can replace this with actual answer content.
                  </div>
                )}
              </div>
            ))}
            {/* More Questions Button */}
            <button className="w-fit self-center bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg mt-4 shadow transition">
              More Questions
            </button>
          </div>
        </section>

        {/* Right (CTA/Assistant Card) */}
        <aside className="w-full lg:w-[350px]">
          <div className="rounded-2xl shadow-lg bg-gradient-to-br from-[#f0eceb] to-[#d4cbe1] p-8 flex flex-col items-center text-center">
            {/* Assistant Illustration */}
            <div className="mb-5 relative w-32 h-32 rounded-full overflow-hidden bg-white shadow">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=ai-assistant"
                alt="AI Assistant"
                className="w-full h-full object-cover"
              />
              {/* Mask for privacy: remove or adjust as needed */}
              <div className="absolute inset-0 bg-gray-400 opacity-60" />
            </div>
            <h2 className="font-bold text-xl text-gray-900 mb-2">AI Assistant</h2>
            <p className="text-gray-700 mb-6 text-sm">
              Get personalized practice tips and feedback from our AI assistant.
            </p>
            <button className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-5 py-3 rounded-lg shadow transition">
              Start Practicing
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default Question;

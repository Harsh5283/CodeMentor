import React, { useState } from "react";
import { useDarkMode } from '../context/DarkModeContext';

const Chatbot = () => {
  const [message, setMessage] = useState("");
  const [selectedRole, setSelectedRole] = useState("Software Eng");
  
  // Use the dark mode context hook
  const { darkMode, toggleDarkMode } = useDarkMode();

  const roles = [
    { id: "web-dev", name: "Web Dev", icon: "code" },
    { id: "app-dev", name: "App Dev", icon: "mobile" },
    { id: "ai-ml", name: "AI/ML", icon: "brain" },
    { id: "data-analyst", name: "Data Analyst", icon: "chart" },
    { id: "cloud-engineer", name: "Cloud Engineer", icon: "cloud" },
    { id: "cybersecurity", name: "Cybersecurity", icon: "shield" },
    { id: "devops", name: "DevOps", icon: "database" },
    { id: "software-eng", name: "Software Eng", icon: "code-bracket" },
  ];

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center gap-3">
          <div className="w-10 h-10 bg-teal-600 dark:bg-teal-500 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-white">CodeMentor</span>
        </div>

        {/* Roles List */}
        <div className="flex-1 overflow-y-auto p-4">
          <nav className="space-y-1">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition ${
                  selectedRole === role.name
                    ? "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-medium"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                <span>{role.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom Links */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Help</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Settings</span>
          </button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col bg-gray-50 dark:bg-gray-900">
        {/* Chat Header */}
        <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=ai-assistant"
              alt="AI Assistant"
              className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-600"
            />
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white">AI Assistant</h2>
              <span className="text-xs text-green-600 dark:text-green-400">Online</span>
            </div>
          </div>
          
          {/* Dark Mode Toggle Button */}
          <button 
            onClick={toggleDarkMode}
            type="button"
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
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
        </header>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* AI Message */}
          <div className="flex gap-3">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=ai-assistant"
              alt="AI"
              className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-600"
            />
            <div className="flex-1">
              <div className="bg-white dark:bg-gray-800 rounded-2xl rounded-tl-none p-4 shadow-sm dark:shadow-lg max-w-2xl">
                <p className="text-gray-800 dark:text-gray-200">
                  Welcome to CodeMentor! I'm here to help you prepare for your software engineering interviews. To get started, tell me about the specific role you're targeting and any particular areas you'd like to focus on.
                </p>
              </div>
            </div>
          </div>

          {/* User Message */}
          <div className="flex gap-3 justify-end">
            <div className="flex-1 flex justify-end">
              <div className="bg-blue-600 dark:bg-blue-500 rounded-2xl rounded-tr-none p-4 shadow-sm max-w-2xl">
                <p className="text-white">
                  I'm preparing for a Software Engineer role at a tech company. I'd like to focus on data structures and algorithms, as well as system design.
                </p>
              </div>
            </div>
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="You"
              className="w-10 h-10 rounded-full"
            />
          </div>
        </div>

        {/* Input Area */}
        <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-6">
          <div className="flex gap-3 max-w-4xl mx-auto">
            <input
              type="text"
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 px-6 py-4 border border-gray-300 dark:border-gray-600 rounded-full bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
            />
            <button className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg transition">
              Send
            </button>
          </div>
          
          {/* Footer Links */}
          <div className="mt-4 flex justify-center gap-6 text-xs text-gray-500 dark:text-gray-400">
            <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">FAQs</a>
            <span>|</span>
            <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">Terms of Service</a>
            <span>|</span>
            <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">Provide Feedback</a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Chatbot;

import React, { useState } from "react";
import { useDarkMode } from '../context/DarkModeContext';

const ResumeAnalyser = () => {
  const [selectedRole, setSelectedRole] = useState("Software Engineer");
  
  // Use the dark mode context hook
  const { darkMode, toggleDarkMode } = useDarkMode();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <nav className="w-full bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center">
              {/* Icon */}
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
            </div>
            <span className="font-bold text-lg text-gray-900 dark:text-white">CodeMentor</span>
          </div>
          <div className="flex space-x-8 text-sm font-medium text-gray-700 dark:text-gray-300">
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Dashboard</a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Practice</a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Interview Prep</a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Resources</a>
          </div>
          <div className="flex space-x-3 items-center">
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
                  className="w-6 h-6 text-gray-400"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
                  />
                </svg>
              )}
            </button>
            <span className="w-8 h-8 bg-gray-200 dark:bg-gray-600 flex items-center justify-center rounded-full font-bold text-gray-700 dark:text-gray-200">M</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-10 px-6">
        <div className="mb-6 flex items-center">
          <a href="#" className="text-sm text-gray-400 dark:text-gray-500 hover:text-blue-700 dark:hover:text-blue-400">&lt; Back to Dashboard</a>
        </div>
        <h1 className="text-2xl font-bold mb-1 text-gray-900 dark:text-white">AI Resume Analyzer</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8 text-sm">
          Upload your resume to get instant feedback and improve your chances of landing your dream job.
        </p>

        {/* Main layout */}
        <div className="grid grid-cols-1 md:grid-cols-[270px_1fr] gap-10">
          {/* Left panel (filter) */}
          <div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm dark:shadow-lg mb-6">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Filter by Role</label>
              <select 
                className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg mb-4 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
              >
                <option>Software Engineer</option>
                <option>Data Analyst</option>
                <option>AI/ML Engineer</option>
                <option>Product Manager</option>
              </select>
              <button className="w-full rounded-lg bg-violet-600 dark:bg-violet-500 text-white font-semibold py-3 mt-2 hover:bg-violet-700 dark:hover:bg-violet-600 transition-colors">
                Apply Filter
              </button>
            </div>
          </div>

          {/* Right panel */}
          <div className="space-y-8">
            {/* Resume Upload */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm dark:shadow-lg p-8 mb-4">
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-10 flex flex-col items-center">
                <div className="mb-2">
                  <svg className="w-10 h-10 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 16v-8m-4 4h8" />
                  </svg>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-2">Drag and drop your resume here</p>
                <span className="text-xs text-gray-400 dark:text-gray-500 mb-6">PDF or DOCX, up to 5MB</span>
                <button className="bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 font-semibold px-5 py-2 rounded-lg hover:bg-violet-200 dark:hover:bg-violet-900/50 transition-colors">
                  Or Select a File
                </button>
              </div>
              <div className="mt-6 flex justify-end">
                <button className="bg-violet-600 dark:bg-violet-500 flex items-center gap-2 text-white font-semibold px-6 py-3 rounded-lg shadow hover:bg-violet-700 dark:hover:bg-violet-600 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v4c0 1.38.56 2.63 1.56 3.56C7.44 15.44 8.69 16 10.07 16h3.86c1.38 0 2.63-.56 3.56-1.56C19.44 13.63 20 12.38 20 11V7" /></svg>
                  Analyze Resume
                </button>
              </div>
            </div>

            {/* Analysis Results */}
            <div>
              <h2 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Analysis Results</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* ATS Card */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm dark:shadow-lg p-6 flex flex-col space-y-4">
                  <div className="flex items-center gap-4">
                    {/* Circular progress */}
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <svg className="absolute inset-0" viewBox="0 0 36 36">
                        <path
                          className="stroke-violet-500 dark:stroke-violet-400"
                          strokeWidth="4"
                          fill="none"
                          strokeDasharray="85, 100"
                          strokeDashoffset="0"
                          d="M18 2.0845
                            a 15.9155 15.9155 0 0 1 0 31.831
                            a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                      </svg>
                      <span className="text-xl font-bold text-violet-700 dark:text-violet-400">85%</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">ATS Score</div>
                      <div className="text-gray-500 dark:text-gray-400 text-sm">Excellent match for the target role.</div>
                    </div>
                  </div>
                </div>
                {/* Keyword match */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm dark:shadow-lg p-6 flex flex-col space-y-2">
                  <div className="font-semibold text-gray-900 dark:text-white">Keyword Match</div>
                  <div className="text-gray-500 dark:text-gray-400 text-sm">15/20 keywords found.</div>
                  <div className="mt-2">
                    {/* Found */}
                    <span className="text-green-700 dark:text-green-400 text-sm font-semibold">Found:</span>
                    <span className="text-gray-700 dark:text-gray-300 text-sm"> REST APIs, Python, SQL...</span>
                  </div>
                  <div>
                    {/* Missing */}
                    <span className="text-amber-700 dark:text-amber-400 text-sm font-semibold">Missing:</span>
                    <span className="text-gray-700 dark:text-gray-300 text-sm"> Docker, Kubernetes...</span>
                  </div>
                </div>
                {/* Skill alignment */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm dark:shadow-lg p-6 flex flex-col">
                  <div className="font-semibold text-gray-900 dark:text-white mb-2">Skill Alignment</div>
                  <div className="text-gray-500 dark:text-gray-400 text-sm mb-2">Strong alignment with required skills.</div>
                  <div className="w-full h-3 rounded-full bg-violet-100 dark:bg-violet-900/30">
                    <div className="h-3 rounded-full bg-violet-600 dark:bg-violet-500" style={{ width: "88%" }}></div>
                  </div>
                </div>
                {/* AI Suggestions */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm dark:shadow-lg p-6">
                  <div className="font-semibold text-gray-900 dark:text-white mb-2">AI Suggestions</div>
                  <div className="text-gray-500 dark:text-gray-400 text-sm mb-4">Actionable tips to improve your resume.</div>
                  <ul className="text-gray-700 dark:text-gray-300 text-sm list-disc list-inside space-y-1">
                    <li>Quantify achievements in your past role.</li>
                    <li>Add a project section to showcase skills.</li>
                  </ul>
                </div>
              </div>
              {/* Download & Re-analyze */}
              <div className="flex gap-3 mt-7">
                <button className="flex items-center gap-2 bg-violet-600 dark:bg-violet-500 hover:bg-violet-700 dark:hover:bg-violet-600 transition-colors text-white font-semibold px-6 py-3 rounded-lg shadow">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 20v-8m8 8V8m-4 4V4m-8 4v8" /></svg>
                  Download Report
                </button>
                <button className="flex items-center gap-2 bg-violet-100 dark:bg-violet-900/30 hover:bg-violet-200 dark:hover:bg-violet-900/50 transition-colors text-violet-700 dark:text-violet-300 font-semibold px-6 py-3 rounded-lg shadow">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v16m16-16v16" /></svg>
                  Re-analyze
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full mt-12 border-t border-gray-200 dark:border-gray-700 text-center py-4 text-gray-400 dark:text-gray-500 text-xs bg-white dark:bg-gray-800">
        Powered by CodeMentor AI · Resume Analyzer v1.0
      </footer>
    </div>
  );
};

export default ResumeAnalyser;

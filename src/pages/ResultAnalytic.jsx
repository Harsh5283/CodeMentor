import React from "react";
import { useDarkMode } from '../context/DarkModeContext';

// Radial progress component with svg
function CircularScore({ score, label }) {
  const radius = 50;
  const stroke = 8;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const progress = (score / 100) * circumference;
  return (
    <div className="flex flex-col items-center">
      <svg width={radius * 2} height={radius * 2}>
        <circle
          stroke="#ede9fe"
          fill="none"
          strokeWidth={stroke}
          cx={radius}
          cy={radius}
          r={normalizedRadius}
        />
        <circle
          stroke="#4f3ff0"
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          cx={radius}
          cy={radius}
          r={normalizedRadius}
        />
        <text
          x="50%" y="52%" textAnchor="middle" dy="0.2em"
          className="text-2xl font-extrabold fill-[#4f3ff0] dark:fill-[#a78bfa] select-none"
        >
          {score}%
        </text>
      </svg>
      <span className="mt-2 text-lg font-semibold text-gray-800 dark:text-gray-200">{label}</span>
      <div className="text-sm text-gray-400 dark:text-gray-500 mt-2 text-center">
        You performed better than 82% of other candidates.
      </div>
    </div>
  );
}

const stats = [
  {
    label: "Total Questions",
    value: 20,
    icon: (
      <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <rect x="4" y="7" width="16" height="13" rx="2" strokeWidth={2}/>
        <path d="M16 3v4M8 3v4M4 11h16"/>
      </svg>
    ),
    color: "bg-purple-100 dark:bg-purple-900/30",
  },
  {
    label: "Correct",
    value: 15,
    icon: (
      <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    ),
    color: "bg-green-100 dark:bg-green-900/30",
  },
  {
    label: "Incorrect",
    value: 5,
    icon: (
      <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <circle cx={12} cy={12} r={10} strokeWidth={2} />
        <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M9 9l6 6m0-6l-6 6" />
      </svg>
    ),
    color: "bg-red-100 dark:bg-red-900/30",
  },
  {
    label: "Time Taken",
    value: "25 min",
    icon: (
      <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <circle cx={12} cy={12} r={10} strokeWidth={2} />
        <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
      </svg>
    ),
    color: "bg-purple-100 dark:bg-purple-900/30",
  },
];

export default function ResultAnalytic() {
  // Use the dark mode context hook
  const { darkMode, toggleDarkMode } = useDarkMode();

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen pb-4">
      {/* Header */}
      <header className="w-full bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center rounded-lg border border-purple-400 dark:border-purple-500">
              <svg className="w-5 h-5 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 20 20">
                <rect x="4" y="4" width="12" height="12" rx="2" strokeWidth={2} />
                <path d="M8 8h4v4H8V8z" fill="currentColor" />
              </svg>
            </div>
            <span className="font-bold text-lg text-gray-900 dark:text-white">CodeMentor</span>
          </div>
          <nav className="flex gap-8 text-gray-600 dark:text-gray-400">
            <a className="hover:text-purple-600 dark:hover:text-purple-400" href="#">Dashboard</a>
            <a className="text-purple-600 dark:text-purple-400 font-semibold" href="#">Practice</a>
            <a className="hover:text-purple-600 dark:hover:text-purple-400" href="#">Interview</a>
            <a className="hover:text-purple-600 dark:hover:text-purple-400" href="#">Community</a>
          </nav>
          <div className="flex items-center gap-4">
            {/* Dark Mode Toggle Button */}
            <button 
              onClick={toggleDarkMode}
              type="button"
              className="p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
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
            <div className="w-7 h-7 rounded-full bg-gray-800 dark:bg-gray-600 text-white flex justify-center items-center font-bold text-sm">S</div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        <div className="pt-10 pb-6">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-1">Quiz Results</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6 text-base">
            Review your performance and identify areas for improvement.
          </p>
          {/* Top stats row */}
          <div className="flex flex-col md:flex-row gap-6">
            {/* Score ring */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow dark:shadow-lg p-7 flex-1 max-w-xs flex flex-col items-center justify-center">
              <div className="font-semibold text-gray-800 dark:text-gray-200 mb-2 text-center">Overall Score</div>
              <CircularScore score={75} label="Excellent" />
            </div>
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Total/Correct */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow dark:shadow-lg px-6 py-5 flex items-center gap-3">
                <span className={`inline-flex p-2 rounded-lg ${stats[0].color}`}>{stats[0].icon}</span>
                <div>
                  <div className="text-md font-semibold text-gray-700 dark:text-gray-300">{stats[0].label}</div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats[0].value}</div>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow dark:shadow-lg px-6 py-5 flex items-center gap-3">
                <span className={`inline-flex p-2 rounded-lg ${stats[1].color}`}>{stats[1].icon}</span>
                <div>
                  <div className="text-md font-semibold text-gray-700 dark:text-gray-300">{stats[1].label}</div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats[1].value}</div>
                </div>
              </div>
              {/* Incorrect/Time */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow dark:shadow-lg px-6 py-5 flex items-center gap-3">
                <span className={`inline-flex p-2 rounded-lg ${stats[2].color}`}>{stats[2].icon}</span>
                <div>
                  <div className="text-md font-semibold text-gray-700 dark:text-gray-300">{stats[2].label}</div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats[2].value}</div>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow dark:shadow-lg px-6 py-5 flex items-center gap-3">
                <span className={`inline-flex p-2 rounded-lg ${stats[3].color}`}>{stats[3].icon}</span>
                <div>
                  <div className="text-md font-semibold text-gray-700 dark:text-gray-300">{stats[3].label}</div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats[3].value}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Score Comparison (Chart area) */}
          <section className="mt-10">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow dark:shadow-lg p-8 min-h-[240px] flex flex-col">
              <div className="font-semibold text-gray-800 dark:text-gray-200 mb-6">
                Score Comparison by Role
              </div>
              {/* Placeholder, implement actual chart here */}
              <div className="flex-1 flex items-end justify-between px-1 pb-3">
                {/* Bar and label placeholders */}
                <div className="flex flex-col items-center">
                  <div className="w-8 rounded bg-purple-100 dark:bg-purple-900/50" style={{height: "60px"}} />
                  <span className="mt-3 text-xs text-gray-500 dark:text-gray-400">Software Engineer</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 rounded bg-purple-100 dark:bg-purple-900/50" style={{height: "32px"}} />
                  <span className="mt-3 text-xs text-gray-500 dark:text-gray-400">Data Scientist</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 rounded bg-purple-100 dark:bg-purple-900/50" style={{height: "52px"}} />
                  <span className="mt-3 text-xs text-gray-500 dark:text-gray-400">Product Manager</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 rounded bg-purple-100 dark:bg-purple-900/50" style={{height: "22px"}} />
                  <span className="mt-3 text-xs text-gray-500 dark:text-gray-400">UX Designer</span>
                </div>
              </div>
            </div>
          </section>

          {/* Action buttons */}
          <div className="flex justify-center gap-4 mt-10 mb-2">
            <button className="flex items-center gap-2 px-6 py-3 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 font-medium hover:bg-purple-200 dark:hover:bg-purple-900/50 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Retake Quiz
            </button>
            <button className="flex items-center gap-2 px-8 py-3 rounded-lg bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white font-semibold transition shadow">
              Go to Dashboard
              <svg className="w-5 h-5 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

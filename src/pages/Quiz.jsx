import React, { useState, useEffect } from "react";

const quiz = [
  {
    question: "What is the time complexity of a hash map insertion operation on average?",
    choices: ["O(1)", "O(n)", "O(log n)", "O(n^2)"]
  }
];

export default function Quiz() {
  const [selected, setSelected] = useState(null);
  
  // Dark mode state - always starts in light mode
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark mode when state changes
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Load saved theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
    }
  }, []);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700">
        <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center rounded-lg border border-purple-500 dark:border-purple-400">
              <svg className="w-5 h-5 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 20 20">
                <rect x="4" y="4" width="12" height="12" rx="2" strokeWidth={2} />
                <path d="M8 8h4v4H8V8z" fill="currentColor" />
              </svg>
            </div>
            <span className="font-bold text-xl text-gray-900 dark:text-white">CodeMentor</span>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center gap-1 text-gray-400 dark:text-gray-500 text-base">
              <svg className="h-5 w-5 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" strokeWidth={2} />
                <path strokeLinecap="round" strokeWidth={2} d="M12 6v6l4 2" />
              </svg>
              <span className="text-gray-700 dark:text-gray-300 font-semibold">25:10</span>
            </div>
            
            {/* Dark Mode Toggle Button */}
            <button 
              onClick={toggleDarkMode}
              type="button"
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition"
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
                  className="w-5 h-5 text-gray-400"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 flex flex-col items-center px-6 py-10">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-1 text-center">Software Engineer Quiz</h1>
        <p className="text-gray-500 dark:text-gray-400 text-center text-base mb-8">
          Test your skills and prepare for your next big role.
        </p>

        {/* Progress Info */}
        <div className="flex justify-between items-center w-full max-w-2xl mb-2 px-1">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Progress</span>
          <span className="text-sm text-gray-500 dark:text-gray-400">Question 2 of 10</span>
        </div>
        {/* Progress bar */}
        <div className="w-full max-w-2xl mb-8">
          <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700">
            <div className="h-2 rounded-full bg-purple-600 dark:bg-purple-500 transition-all duration-500" style={{width: '23%'}} />
          </div>
        </div>

        {/* Quiz Card */}
        <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-2xl shadow-md dark:shadow-lg p-8 mb-6 flex flex-col transition">
          {/* Question number */}
          <span className="text-sm font-semibold text-purple-700 dark:text-purple-400 mb-1">Question 2</span>
          {/* Main Question */}
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            What is the time complexity of a hash map insertion operation on average?
          </h2>
          {/* Radio group */}
          <form className="flex flex-col gap-4 mb-6">
            {quiz[0].choices.map((opt, i) => (
              <label key={i} className="cursor-pointer flex items-center px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-purple-400 dark:hover:border-purple-500 transition bg-white dark:bg-gray-700">
                <input
                  type="radio"
                  name="q"
                  checked={selected === i}
                  onChange={() => setSelected(i)}
                  className="form-radio text-purple-600 dark:text-purple-500 w-5 h-5 mr-4 accent-purple-600 dark:accent-purple-500 cursor-pointer"
                />
                <span className="text-base text-gray-800 dark:text-gray-200">{opt}</span>
              </label>
            ))}
          </form>
          {/* Nav buttons */}
          <div className="flex justify-between gap-3 mt-4">
            <button
              className="rounded-lg px-6 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-semibold border border-gray-200 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
            >
              Previous
            </button>
            <button
              className="rounded-lg px-10 py-2 bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white font-semibold transition"
            >
              Next
            </button>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="text-center text-gray-400 dark:text-gray-500 text-sm py-4 bg-transparent">
        Powered by CodeMentor AI
      </footer>
    </div>
  );
}

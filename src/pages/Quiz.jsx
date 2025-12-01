import React, { useState } from "react";
import { useDarkMode } from '../context/DarkModeContext';
import Navbar from "../components/Navbar.jsx";

const quiz = [
  {
    question: "What is the time complexity of a hash map insertion operation on average?",
    choices: ["O(1)", "O(n)", "O(log n)", "O(n^2)"]
  }
];

export default function Quiz() {
  const [selected, setSelected] = useState(null);
  
  // Use app-wide dark mode context
  const { darkMode, toggleDarkMode } = useDarkMode();

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen flex flex-col">
      <Navbar />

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

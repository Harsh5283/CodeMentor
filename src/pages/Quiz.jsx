import React, { useState } from "react";

const quiz = [
  {
    question: "What is the time complexity of a hash map insertion operation on average?",
    choices: ["O(1)", "O(n)", "O(log n)", "O(n^2)"]
  }
];

export default function Quiz() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center rounded-lg border border-purple-500">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 20 20">
                <rect x="4" y="4" width="12" height="12" rx="2" strokeWidth={2} />
                <path d="M8 8h4v4H8V8z" fill="currentColor" />
              </svg>
            </div>
            <span className="font-bold text-xl text-gray-900">CodeMentor</span>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center gap-1 text-gray-400 text-base">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" strokeWidth={2} />
                <path strokeLinecap="round" strokeWidth={2} d="M12 6v6l4 2" />
              </svg>
              <span className="text-gray-700 font-semibold">25:10</span>
            </div>
            <button className="p-2 rounded-full hover:bg-gray-100 transition">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="6" y="6" width="12" height="12" rx="2" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 flex flex-col items-center px-6 py-10">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-1 text-center">Software Engineer Quiz</h1>
        <p className="text-gray-500 text-center text-base mb-8">
          Test your skills and prepare for your next big role.
        </p>

        {/* Progress Info */}
        <div className="flex justify-between items-center w-full max-w-2xl mb-2 px-1">
          <span className="text-sm font-medium text-gray-600">Progress</span>
          <span className="text-sm text-gray-500">Question 2 of 10</span>
        </div>
        {/* Progress bar */}
        <div className="w-full max-w-2xl mb-8">
          <div className="w-full h-2 rounded-full bg-gray-200">
            <div className="h-2 rounded-full bg-purple-600 transition-all duration-500" style={{width: '23%'}} />
          </div>
        </div>

        {/* Quiz Card */}
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-md p-8 mb-6 flex flex-col transition">
          {/* Question number */}
          <span className="text-sm font-semibold text-purple-700 mb-1">Question 2</span>
          {/* Main Question */}
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            What is the time complexity of a hash map insertion operation on average?
          </h2>
          {/* Radio group */}
          <form className="flex flex-col gap-4 mb-6">
            {quiz[0].choices.map((opt, i) => (
              <label key={i} className="cursor-pointer flex items-center px-4 py-3 rounded-lg border border-gray-200 hover:border-purple-400 transition">
                <input
                  type="radio"
                  name="q"
                  checked={selected === i}
                  onChange={() => setSelected(i)}
                  className="form-radio text-purple-600 w-5 h-5 mr-4 accent-purple-600 cursor-pointer"
                />
                <span className="text-base text-gray-800">{opt}</span>
              </label>
            ))}
          </form>
          {/* Nav buttons */}
          <div className="flex justify-between gap-3 mt-4">
            <button
              className="rounded-lg px-6 py-2 bg-gray-100 text-gray-600 font-semibold border border-gray-200 hover:bg-gray-200 transition"
            >
              Previous
            </button>
            <button
              className="rounded-lg px-10 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold transition"
            >
              Next
            </button>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="text-center text-gray-400 text-sm py-4 bg-transparent">
        Powered by CodeMentor AI
      </footer>
    </div>
  );
}

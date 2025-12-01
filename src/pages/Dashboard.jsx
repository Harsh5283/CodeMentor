import React, { useState } from "react";
import { useDarkMode } from "../context/DarkModeContext";
import Navbar from "../components/Navbar.jsx";
import { useAuth } from '../context/Authcontext.jsx';

export default function Profile() {
  const { darkMode, toggleDarkMode } = useDarkMode();

  const { user, updateUser, logout } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    role: user?.role || "",
    joined: user?.joined || "",
  });

  const [todo, setTodo] = useState("");
  const [tasks, setTasks] = useState([
    { id: 1, text: "Review project proposal", done: true },
    { id: 2, text: "Schedule team meeting", done: false },
    { id: 3, text: "Prepare presentation slides", done: false },
  ]);

  const addTask = () => {
    if (!todo.trim()) return;
    setTasks(prev => [...prev, { id: Date.now(), text: todo.trim(), done: false }]);
    setTodo("");
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Profile header + form + todo */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile card */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm dark:shadow-lg p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=sophia"
                alt="Sophia Bennett"
                className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700"
              />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Sophia Bennett</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">sophia.bennett@email.com</p>
              </div>
            </div>
            <button className="px-4 py-2 text-sm font-semibold rounded-lg border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
              Edit Profile
            </button>
          </section>

          {/* Personal info form */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm dark:shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400">Name</label>
                <input
                  value={form.name}
                  onChange={e => setForm(s => ({ ...s, name: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-3"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400">Email</label>
                <input
                  value={form.email}
                  onChange={e => setForm(s => ({ ...s, email: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-3"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400">Role</label>
                <input
                  value={form.role}
                  onChange={e => setForm(s => ({ ...s, role: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-3"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400">Joined on</label>
                <input
                  value={form.joined}
                  onChange={e => setForm(s => ({ ...s, joined: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-3"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button onClick={() => { updateUser(form); }} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">
                Save Changes
              </button>
              <button className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                Change Password
              </button>
            </div>
          </section>

          {/* Todo list */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm dark:shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Todo List</h3>
            <div className="flex gap-3 mb-4">
              <input
                type="text"
                placeholder="Add a new task..."
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
                className="flex-1 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-3"
              />
              <button
                onClick={addTask}
                className="px-4 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold"
              >
                Add
              </button>
            </div>

            <div className="space-y-3">
              {tasks.map(t => (
                <label key={t.id} className="flex items-center gap-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() => toggleTask(t.id)}
                    className="w-4 h-4 accent-purple-600"
                  />
                  <span className={`text-sm ${t.done ? "text-gray-400 line-through" : "text-gray-700 dark:text-gray-200"}`}>
                    {t.text}
                  </span>
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* Right: activity + logout */}
        <aside className="space-y-6">
          {/* Activity Summary */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm dark:shadow-lg p-6">
            <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Activity Summary</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3">
                <span className="text-sm text-gray-600 dark:text-gray-300">Quizzes Taken</span>
                <span className="text-purple-600 dark:text-purple-400 font-semibold">5</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3">
                <span className="text-sm text-gray-600 dark:text-gray-300">Tasks Completed</span>
                <span className="text-purple-600 dark:text-purple-400 font-semibold">20</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3">
                <span className="text-sm text-gray-600 dark:text-gray-300">Joined On</span>
                <span className="text-xs text-purple-600 dark:text-purple-400">Jan 15, 2022</span>
              </div>
            </div>
          </section>

          {/* Logout */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm dark:shadow-lg p-6">
            <button onClick={() => { logout(); }} className="w-full py-3 rounded-lg border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-semibold hover:bg-gray-50 dark:hover:bg-gray-700">
              Logout
            </button>
          </section>
        </aside>
      </div>
    </div>
  );
}

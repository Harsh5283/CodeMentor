import React, { useState, useRef, useEffect } from "react";
import { useDarkMode } from '../context/DarkModeContext';
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

const Chatbot = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, from: 'bot', text: "Welcome to CodeMentor! Tell me which role you're preparing for and any areas to focus on." }
  ]);
  const [selectedRole, setSelectedRole] = useState("Software Eng");
  const scrollRef = useRef(null);

  const { darkMode, toggleDarkMode } = useDarkMode();

  const roles = [
    { id: "web-dev", name: "Web Dev", icon: "</>" },
    { id: "app-dev", name: "App Dev", icon: "📱" },
    { id: "ai-ml", name: "AI/ML", icon: "🤖" },
    { id: "data-analyst", name: "Data Analyst", icon: "📊" },
    { id: "cloud-engineer", name: "Cloud Engineer", icon: "☁️" },
    { id: "cybersecurity", name: "Cybersecurity", icon: "🛡️" },
    { id: "devops", name: "DevOps", icon: "⚙️" },
    { id: "software-eng", name: "Software Eng", icon: "💻" },
  ];

  // auto-scroll when messages change
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const sendMessage = () => {
    if (!message.trim()) return;
    const userMsg = { id: Date.now(), from: 'user', text: message.trim() };
    setMessages(prev => [...prev, userMsg]);
    setMessage('');

    // fake bot reply
    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now() + 1, from: 'bot', text: `Got it — focusing on ${selectedRole}. Tip: explain trade-offs when you solve problems.` }]);
    }, 700);
  };

  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      <Navbar />

  <div className="min-h-[calc(100vh-4rem)] flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-70 bg-gradient-to-b from-gray-800 to-gray-900 text-gray-100 p-4 flex flex-col gap-4 border-r border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-start shadow-lg">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div>
              <div className="text-sm font-semibold">AI Assistant</div>
              <div className="text-xs text-gray-400">Smart practice & interview prep</div>
            </div>
          </div>

          <div className="mt-3">
            <h4 className="text-xs text-gray-400 uppercase tracking-wider mb-2">Roles</h4>
            <nav className="space-y-2">
              {roles.map(r => (
                <button
                  key={r.id}
                  onClick={() => setSelectedRole(r.name)}
                  className={`w-full flex items-center justify-start gap-3 px-3 py-2 rounded-lg transition-all text-sm ${selectedRole === r.name ? 'bg-gray-700 text-white shadow' : 'text-gray-300 hover:bg-gray-700/40'}`}
                >
                  <span className="w-6 text-center text-sm">{r.icon}</span>
                  <span className="truncate">{r.name}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-auto space-y-2">
            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-300 hover:bg-gray-700/30 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-9 13V11"/></svg>
              <span>Help</span>
            </button>
            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-300 hover:bg-gray-700/30 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3"/></svg>
              <span>Settings</span>
            </button>
          </div>
        </aside>

        {/* Chat area */}
        <main className="flex-1 flex flex-col">
          <div className="flex items-start justify-between px-6 py-4 border-b border-gray-800/60 bg-gradient-to-b from-transparent to-gray-800/5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/></svg>
              </div>
              <div>
                <div className="font-semibold">AI Assistant</div>
                <div className="text-xs text-gray-400">Role: <span className="text-indigo-300">{selectedRole}</span></div>
              </div>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-transparent to-gray-900/5">
            <div className="max-w-3xl mx-auto">
              {messages.map(m => (
                <div key={m.id} className={`flex items-start gap-3 ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {m.from === 'bot' && (
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=ai-assistant" alt="bot" className="w-10 h-10 rounded-full" />
                  )}

                  <div className={`max-w-xl break-words px-4 py-3 rounded-2xl shadow-sm ${m.from === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-gray-800 text-gray-100 rounded-bl-none'}`}>
                    <div className="text-sm leading-relaxed whitespace-pre-wrap">{m.text}</div>
                  </div>

                  {m.from === 'user' && (
                    <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="you" className="w-9 h-9 rounded-full" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="px-6 py-4 border-t border-gray-800/60 bg-gradient-to-t from-gray-900/5 to-transparent">
            <div className="max-w-3xl mx-auto flex items-center gap-3">
              <input
                type="text"
                placeholder="Ask about algorithms, systems design, or interview tips..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') sendMessage(); }}
                className="flex-1 rounded-full bg-gray-800/60 placeholder-gray-400 text-white px-5 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
              <button onClick={sendMessage} className="inline-flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-3 rounded-full shadow-lg transition">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M2 12l20-8-8 20-4-9-8-3z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span className="text-sm font-semibold">Send</span>
              </button>
            </div>

          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Chatbot;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { useDarkMode } from '../context/DarkModeContext.jsx';
import { useAuth } from '../context/Authcontext.jsx';
import Card from '../components/Card.jsx';

const LandingPage = () => {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const navigate = useNavigate();

  const goToLogin = () => navigate('/login');
  const goToSignup = () => navigate('/signup');

  const { isAuthenticated } = useAuth();

  const roles = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Web Developer',
    bgColor: 'bg-blue-50 dark:bg-blue-900',
    iconColor: 'text-blue-600 dark:text-blue-400',
    buttonColor: 'bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-800 dark:text-blue-200'
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: 'App Developer',
    bgColor: 'bg-purple-50 dark:bg-purple-900',
    iconColor: 'text-purple-600 dark:text-purple-400',
    buttonColor: 'bg-purple-100 text-purple-700 hover:bg-purple-200 dark:bg-purple-800 dark:text-purple-200'
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'AI/ML Engineer',
    bgColor: 'bg-cyan-50 dark:bg-cyan-900',
    iconColor: 'text-cyan-600 dark:text-cyan-400',
    buttonColor: 'bg-cyan-100 text-cyan-700 hover:bg-cyan-200 dark:bg-cyan-800 dark:text-cyan-200'
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Data Analyst',
    bgColor: 'bg-purple-50 dark:bg-purple-900',
    iconColor: 'text-purple-600 dark:text-purple-400',
    buttonColor: 'bg-purple-100 text-purple-700 hover:bg-purple-200 dark:bg-purple-800 dark:text-purple-200'
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Cybersecurity Expert',
    bgColor: 'bg-blue-50 dark:bg-blue-900',
    iconColor: 'text-blue-600 dark:text-blue-400',
    buttonColor: 'bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-800 dark:text-blue-200'
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
    title: 'Cloud Engineer',
    bgColor: 'bg-purple-50 dark:bg-purple-900',
    iconColor: 'text-purple-600 dark:text-purple-400',
    buttonColor: 'bg-purple-100 text-purple-700 hover:bg-purple-200 dark:bg-purple-800 dark:text-purple-200'
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: 'DevOps Engineer',
    bgColor: 'bg-cyan-50 dark:bg-cyan-900',
    iconColor: 'text-cyan-600 dark:text-cyan-400',
    buttonColor: 'bg-cyan-100 text-cyan-700 hover:bg-cyan-200 dark:bg-cyan-800 dark:text-cyan-200'
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Software Engineer',
    bgColor: 'bg-purple-50 dark:bg-purple-900',
    iconColor: 'text-purple-600 dark:text-purple-400',
    buttonColor: 'bg-purple-100 text-purple-700 hover:bg-purple-200 dark:bg-purple-800 dark:text-purple-200'
  }
];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <div className="relative bg-gray-900 h-[500px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 max-w-5xl">
            Crack your dream tech interview with AI guidance
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-3xl">
            Our AI-powered platform provides personalized feedback to help you ace your next interview and land your dream job.
          </p>
            <div className="flex gap-4">
              <button onClick={() => navigate('/signup')} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg text-lg">
                Get Started
              </button>
            </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative max-w-xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search for a role..."
            className="w-full pl-12 pr-4 py-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400"
          />
        </div>
      </div>

        

      {/* Role Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role, index) => (
            <Card
              key={index}
              icon={role.icon}
              title={role.title}
              bgColor={role.bgColor}
              iconColor={role.iconColor}
              buttonColor={role.buttonColor}
              onClick={() => {
                if (!isAuthenticated) return navigate('/login');
                navigate('/questions', { state: { role: role.title } });
              }}
            />
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-lg">
            Load More
          </button>
        </div>
      </div>

      {/* About Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">About CodeMentor</h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              CodeMentor helps you prepare for technical interviews with AI-powered practice, personalized paths, instant feedback, and expert mentorship — all in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { emoji: '🤖', title: 'AI Chatbot to practice', desc: 'Simulate real interviews with AI.' },
              { emoji: '🎯', title: 'Personalized Learning', desc: 'Adaptive learning paths tailored to you.' },
              { emoji: '📊', title: 'Quizes to inhance your learning', desc: 'Get performance analytics after each session.' },
              { emoji: '👨‍🏫', title: 'AI generated Q&A', desc: 'Learn from industry professionals.' },
            ].map((f, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 flex flex-col items-start gap-4 transform transition-transform duration-300 hover:scale-[1.03] hover:shadow-xl"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900 text-2xl">
                  <span className="block" aria-hidden>{f.emoji}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{f.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

      {/* How It Works Section */}
      <section className="bg-gray-50 dark:bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">How It Works</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 flex flex-col items-start gap-4 transform transition-transform duration-300 hover:shadow-lg hover:scale-[1.02]">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900 text-2xl">🎯</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Sign Up &amp; Choose a Role</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Create an account and pick the role you want to prepare for.</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 flex flex-col items-start gap-4 transform transition-transform duration-300 hover:shadow-lg hover:scale-[1.02]">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900 text-2xl">🤖</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Give Quizes & Check your Progress</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Run mock interviews powered by our AI assistant to simulate real interview scenarios.</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 flex flex-col items-start gap-4 transform transition-transform duration-300 hover:shadow-lg hover:scale-[1.02]">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900 text-2xl">📊</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Get Personalized Feedback</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Receive actionable feedback and analytics to track your progress and improve.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LandingPage;

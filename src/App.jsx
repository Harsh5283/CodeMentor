import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import ResumeAnalyser from './pages/ResumeAnalyser';
import Question from './pages/Question';
import DarkModeProvider from './context/DarkModeContext';
import Login from './pages/Login';
import Quiz from './pages/Quiz';
import Signup from './pages/Signup';
import ResultAnalytic from './pages/ResultAnalytic';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <DarkModeProvider>
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/resume-analyser" element={<ResumeAnalyser />} />
        <Route path="/question" element={<Question />} />
        <Route path="/login" element={<Login />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/result-analytic" element={<ResultAnalytic />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
    </DarkModeProvider>
  );
}

export default App;

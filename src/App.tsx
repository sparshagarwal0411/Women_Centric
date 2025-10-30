import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { StickyButtons } from './components/StickyButtons';
import { Home } from './pages/Home';
import { SchemeFinder } from './pages/SchemeFinder';
import { StorefrontBuilder } from './pages/StorefrontBuilder';
import { MentorshipNetwork } from './pages/MentorshipNetwork';
import { FinanceToolkit } from './pages/FinanceToolkit';
import  Login  from './pages/Login';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('darkMode', (!darkMode).toString());
  };

  return (
    <Router>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        <Navigation darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/scheme-finder" element={<SchemeFinder />} />
  <Route path="/storefront" element={<StorefrontBuilder />} />
  <Route path="/mentorship" element={<MentorshipNetwork />} />
  <Route path="/finance" element={<FinanceToolkit />} />
  <Route path="/login" element={<Login />} /> {/* ✅ Added this line */}
</Routes>
        <Footer />
        <StickyButtons />
      </div>
    </Router>
  );
}

export default App;

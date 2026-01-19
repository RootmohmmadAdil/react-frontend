import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import UserReport from './pages/UserReport';
import AdminPanel from './pages/AdminPanel';
import './App.css';

function ThemeToggle() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);
  return (
    <button className="btn secondary-btn" onClick={() => setDark(!dark)} aria-label="Toggle theme">
      {dark ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
}

function Header() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  return (
    <div className="glass" style={{ padding: 16, margin: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <span style={{ fontWeight:700, color:'var(--text)' }}>🐾 PashuSewa</span>
        <nav style={{ display:'flex', gap:8 }}>
          <Link className="btn secondary-btn" to="/">Home</Link>
          <Link className="btn secondary-btn" to="/admin">NGO Panel</Link>
        </nav>
      </div>
      <div style={{ display:'flex', gap:8 }}>
        <ThemeToggle />
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <Toaster position="top-right" />
        <Routes>
          <Route path="/" element={<UserReport />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

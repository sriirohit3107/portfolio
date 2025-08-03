import './App.css';
import Landing from './components/Landing';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import React, { useState, createContext, useContext } from 'react';

export const ThemeContext = createContext();

function ThemeToggle() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      style={{
        position: 'fixed',
        top: 18,
        right: 24,
        zIndex: 2000,
        background: theme === 'dark' ? '#222' : '#fff',
        color: theme === 'dark' ? '#fff' : '#222',
        border: '1.5px solid #00bfff',
        borderRadius: 24,
        padding: '8px 18px',
        fontWeight: 'bold',
        fontSize: 16,
        boxShadow: '0 2px 12px #00bfff22',
        cursor: 'pointer',
        transition: 'background 0.2s, color 0.2s',
      }}
      aria-label="Toggle dark/light mode"
    >
      {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
}

function App() {
  const [theme, setTheme] = useState('dark');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className={theme === 'dark' ? 'theme-dark' : 'theme-light'}>
        <ThemeToggle />
        <Landing />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;

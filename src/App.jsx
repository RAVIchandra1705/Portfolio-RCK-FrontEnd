import React, { useState, useEffect } from 'react';
import HeroSection from './HeroSection';
import AboutMe from './AboutMeSection';
import Projects from './ProjectsSection';
import Projects_PP from './Projects_Section_PP';
import Projects_AP from './Projects_Section_AP';
import Skills from './SkillsSection';
import Certifications from './CertificationsSection';
import Admin_Login from './DashBoard_Login';
import Admin_Dashboard from './DashBoardSection';
import ContactMe from './ContactMeSection';
import logoImg from './assets/Logo.png';
import './App.css';

const VALID_PAGES = [
  'home',
  'about',
  'projects',
  'projects_pp',
  'projects_ap',
  'skills',
  'certifications',
  'admin_login',
  'admin_dashboard',
  'contact',
];

const getInitialPage = () => {
  const path = window.location.pathname.replace(/^\/|\/$/g, '');
  return VALID_PAGES.includes(path) ? path : 'home';
};

function App() {
  // Keeps track of the current visible page synced with browser URL
  const [activePage, setActivePage] = useState(getInitialPage);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Sync browser Back / Forward arrows with activePage
  useEffect(() => {
    const initialPath = activePage === 'home' ? '/' : `/${activePage}`;
    window.history.replaceState({ page: activePage }, '', initialPath);

    const handlePopState = (event) => {
      if (event.state && event.state.page && VALID_PAGES.includes(event.state.page)) {
        setActivePage(event.state.page);
      } else {
        setActivePage(getInitialPage());
      }
      setIsMobileMenuOpen(false);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Optional: Wake up Render backend in the background as soon as portfolio loads
  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_BASE_URL;
    if (apiUrl) {
      fetch(`${apiUrl}/api/assets/file/7`, { method: 'HEAD'}).catch(() => {});
    }
  }, []);

  // Unified navigation handler (updates state, browser URL history, and closes mobile menu)
  const handleNavClick = (page) => {
    if (page !== activePage) {
      const nextPath = page === 'home' ? '/' : `/${page}`;
      window.history.pushState({ page }, '', nextPath);
      setActivePage(page);
    }
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Renders the active component in the middle (passes handleNavClick so sub-buttons also update browser history)
  const renderMiddleContent = () => {
    switch (activePage) {
      case 'home':
        return <HeroSection setActivePage={handleNavClick} />;
      case 'about':
        return <AboutMe />;
      case 'projects':
        return <Projects setActivePage={handleNavClick} />;
      case 'projects_pp':
        return <Projects_PP setActivePage={handleNavClick} />;
      case 'projects_ap':
        return <Projects_AP setActivePage={handleNavClick} />;
      case 'skills':
        return <Skills />;
      case 'certifications':
        return <Certifications />;
      case 'admin_login':
        return <Admin_Login setActivePage={handleNavClick} />;
      case 'admin_dashboard':
        return <Admin_Dashboard setActivePage={handleNavClick} />;
      case 'contact':
        return <ContactMe />;
      default:
        return <HeroSection setActivePage={handleNavClick} />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#030712] text-white font-sans selection:bg-emerald-500 selection:text-black overflow-x-hidden flex flex-col justify-between">
      
      {/* ================= PERMANENT NAVBAR ================= */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] md:w-[90%] xl:w-[85%] h-20 md:h-24 flex items-center pointer-events-none">  
        {/* Logo Container */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="absolute left-0 md:-left-12 lg:-left-16 top-1/2 -translate-y-1/2 z-50 cursor-pointer group pointer-events-auto"
        >
          <div className="relative p-1.5 sm:p-2 md:p-2.5 bg-[#060b13]/90 backdrop-blur-md border border-gray-800/80 rounded-2xl shadow-2xl shadow-emerald-950/20 transition-all duration-300 hover:border-emerald-500/40 group-hover:shadow-emerald-500/10">
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-emerald-500/40 rounded-tl-xl group-hover:border-emerald-400"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-emerald-500/40 rounded-br-xl group-hover:border-emerald-400"></div>
            <img src={logoImg} alt="Logo" className="h-12 sm:h-14 md:h-20 w-auto object-contain" />
          </div>
        </div>

        {/* Navigation Bar Capsule + Mobile Dropdown Wrapper */}
        <div className="w-full relative pointer-events-auto">
          <nav className="w-full flex items-center justify-between pl-16 sm:pl-24 md:pl-36 pr-3 sm:pr-6 py-2 sm:py-3 bg-[#0b0f19]/90 backdrop-blur-md border border-gray-800 rounded-full shadow-lg">
            
            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-gray-400 mx-auto">
              <button 
                onClick={() => handleNavClick('home')} 
                className={`transition ${activePage === 'home' ? 'text-emerald-400 border-b-2 border-emerald-400 pb-0.5' : 'hover:text-white'}`}
              >
                HOME
              </button>
              <button 
                onClick={() => handleNavClick('about')} 
                className={`transition ${activePage === 'about' ? 'text-emerald-400 border-b-2 border-emerald-400 pb-0.5' : 'hover:text-white'}`}
              >
                ABOUT ME
              </button>
              <button 
                onClick={() => handleNavClick('projects')} 
                className={`transition ${activePage === 'projects' || activePage === 'projects_pp' || activePage === 'projects_ap' ? 'text-emerald-400 border-b-2 border-emerald-400 pb-0.5' : 'hover:text-white'}`}
              >
                PROJECTS
              </button>
              <button 
                onClick={() => handleNavClick('skills')} 
                className={`transition ${activePage === 'skills' ? 'text-emerald-400 border-b-2 border-emerald-400 pb-0.5' : 'hover:text-white'}`}
              >
                SKILLS
              </button>
              <button 
                onClick={() => handleNavClick('certifications')} 
                className={`transition ${activePage === 'certifications' ? 'text-emerald-400 border-b-2 border-emerald-400 pb-0.5' : 'hover:text-white'}`}
              >
                CERTIFICATIONS
              </button>
              <button 
                onClick={() => handleNavClick('admin_login')} 
                className={`transition ${activePage === 'admin_login' || activePage === 'admin_dashboard' ? 'text-emerald-400 border-b-2 border-emerald-400 pb-0.5' : 'hover:text-white'}`}
              >
                ADMIN LOGIN
              </button>
              <button 
                onClick={() => handleNavClick('contact')} 
                className={`transition ${activePage === 'contact' ? 'text-emerald-400 border-b-2 border-emerald-400 pb-0.5' : 'hover:text-white'}`}
              >
                CONTACT ME
              </button>
            </div>

            {/* Right Actions: Hire Me Button + Mobile Hamburger Button */}
            <div className="flex items-center gap-2 sm:gap-3 ml-auto md:ml-0">
              <button 
                onClick={() => handleNavClick('contact')}
                className="px-3.5 sm:px-5 py-1.5 sm:py-2 bg-emerald-500 hover:bg-emerald-600 text-black font-semibold text-xs sm:text-sm rounded-full shadow-md transition transform hover:scale-105 whitespace-nowrap"
              >
                Hire Me
              </button>

              {/* Hamburger Toggle Button (Visible ONLY on Mobile < 768px) */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle Navigation Menu"
                className="md:hidden w-9 h-9 flex items-center justify-center rounded-full bg-[#030712]/80 border border-gray-700 text-gray-300 hover:text-emerald-400 hover:border-emerald-500 transition"
              >
                <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-base`}></i>
              </button>
            </div>
          </nav>

          {/* Mobile Dropdown Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 mt-3 z-50 p-4 bg-[#0b0f19]/95 backdrop-blur-xl border border-gray-800 rounded-2xl shadow-2xl flex flex-col space-y-2 text-sm font-medium text-gray-300">
              {[
                { id: 'home', label: 'HOME' },
                { id: 'about', label: 'ABOUT ME' },
                { id: 'projects', label: 'PROJECTS' },
                { id: 'skills', label: 'SKILLS' },
                { id: 'certifications', label: 'CERTIFICATIONS' },
                { id: 'admin_login', label: 'ADMIN LOGIN' },
                { id: 'contact', label: 'CONTACT ME' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl transition ${
                    activePage === item.id
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold'
                      : 'hover:bg-gray-800/60 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* ================= DYNAMIC MIDDLE CONTENT ================= */}
      <div className="pt-4 pb-24">
        {renderMiddleContent()}
      </div>

      {/* ================= PERMANENT FOOTER ================= */}
      <footer className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[94%] md:w-[90%] xl:w-[85%] pointer-events-none">
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-2 md:gap-4 p-3 md:p-3.5 border border-gray-800/60 bg-[#050911]/90 backdrop-blur-md rounded-xl text-[11px] text-gray-500 pointer-events-auto shadow-xl shadow-black/40">
          <p>© 2026 Ravichandra Karella. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="https://www.linkedin.com/in/ravichandra-karella-60a11323a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank" rel="noopener noreferrer" 
              className="flex items-center gap-1 hover:text-white transition text-blue-500">
              <i className="fa-brands fa-linkedin-in"></i> <span className="text-gray-500 hover:text-white">LinkedIn</span>
            </a>
            <a href="https://github.com/RAVIchandra1705"
              target="_blank" rel="noopener noreferrer" 
              className="flex items-center gap-1 hover:text-white transition text-white">
              <i className="fa-brands fa-github"></i> <span className="text-gray-500 hover:text-white">GitHub</span>
            </a>
            <a href="https://discord.gg/SPYD8DxXE"
              target="_blank" rel="noopener noreferrer" 
              className="flex items-center gap-1 hover:text-white transition text-orange-400">
              <i className="fa-brands fa-discord"></i> <span className="text-gray-500 hover:text-white">Discord</span>
            </a>
            <a href="https://www.instagram.com/ravichandra-karella/" 
              target="_blank" rel="noopener noreferrer" 
              className="flex items-center gap-1 hover:text-white transition text-pink-500">
              <i className="fa-brands fa-instagram"></i> <span className="text-gray-500 hover:text-white">Instagram</span>
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
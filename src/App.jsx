
import React, { useState } from 'react'
import HeroSection from './HeroSection'
import AboutMe from './AboutMeSection'
import Projects from './ProjectsSection'
import Projects_PP from './Projects_Section_PP'
import Projects_AP from './Projects_Section_AP' 
import Skills from './SkillsSection'
import Certifications from './CertificationsSection'
import Admin_Login from './DashBoard_Login'
import Admin_Dashboard from './DashBoardSection'
import ContactMe from './ContactMeSection' 
import logoImg from './assets/Logo.png';
import './App.css'

function App() {


  // Keeps track of the current visible page. Default is 'home'
  const [activePage, setActivePage] = useState('home');

  // This function decides exactly what component renders in the middle
  const renderMiddleContent = () => {
    switch (activePage) {
      case 'home':
        return <HeroSection setActivePage={setActivePage} />;
      case 'about':
        return <AboutMe />;
      case 'projects':
        return <Projects setActivePage={setActivePage} />;
      case 'projects_pp':
        return <Projects_PP setActivePage={setActivePage} />;
      case 'projects_ap':
        return <Projects_AP setActivePage={setActivePage} />;
      case 'skills':
        return <Skills />;
      case 'certifications':
        return <Certifications />;
      case 'admin_login':
        return <Admin_Login setActivePage={setActivePage} />;
      case 'admin_dashboard':
        return <Admin_Dashboard setActivePage={setActivePage} />;
      case 'contact':
        return <ContactMe />;
      default:
        return <HeroSection setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#030712] text-white font-sans selection:bg-emerald-500 selection:text-black selection:text-black overflow-hidden flex flex-col justify-between">
      
      {/* ================= PERMANENT NAVBAR ================= */}
     {/*} <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl h-24 flex items-center pointer-events-none"> */}
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] xl:w-[85%] h-24 flex items-center pointer-events-none">  
        {/* Logo Container */}
        <div 
          onClick={() => setActivePage('home')} 
          className="absolute -left-12 lg:-left-16 top-1/2 -translate-y-1/2 z-50 cursor-pointer group pointer-events-auto"
        >
          <div className="relative p-2.5 bg-[#060b13]/90 backdrop-blur-md border border-gray-800/80 rounded-2xl shadow-2xl shadow-emerald-950/20 transition-all duration-300 hover:border-emerald-500/40 group-hover:shadow-emerald-500/10">
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-emerald-500/40 rounded-tl-xl group-hover:border-emerald-400"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-emerald-500/40 rounded-br-xl group-hover:border-emerald-400"></div>
            <img src={logoImg} alt="Logo" className="h-20 w-auto object-contain" />
          </div>
        </div>

        {/* Navigation Bar Capsule */}
        <nav className="w-full flex items-center justify-between pl-24 sm:pl-28 md:pl-36 pr-6 py-3 bg-[#0b0f19]/80 backdrop-blur-md border border-gray-800 rounded-full shadow-lg pointer-events-auto">
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400 mx-auto">
            <button 
              onClick={() => setActivePage('home')} 
              className={`transition ${activePage === 'home' ? 'text-emerald-400 border-b-2 border-emerald-400 pb-0.5' : 'hover:text-white'}`}
            >
              HOME
            </button>
            <button 
              onClick={() => setActivePage('about')} 
              className={`transition ${activePage === 'about' ? 'text-emerald-400 border-b-2 border-emerald-400 pb-0.5' : 'hover:text-white'}`}
            >
              ABOUT ME
            </button>
            <button 
              onClick={() => setActivePage('projects')} 
              className={`transition ${activePage === 'projects' ? 'text-emerald-400 border-b-2 border-emerald-400 pb-0.5' : 'hover:text-white'}`}
            >
              PROJECTS
            </button>
            <button 
              onClick={() => setActivePage('skills')} 
              className={`transition ${activePage === 'skills' ? 'text-emerald-400 border-b-2 border-emerald-400 pb-0.5' : 'hover:text-white'}`}
            >
              SKILLS
            </button>
            <button 
              onClick={() => setActivePage('certifications')} 
              className={`transition ${activePage === 'certifications' ? 'text-emerald-400 border-b-2 border-emerald-400 pb-0.5' : 'hover:text-white'}`}
            >
              CERTIFICATIONS
            </button>
            <button 
              onClick={() => setActivePage('admin_login')} 
              className={`transition ${activePage === 'admin_login' ? 'text-emerald-400 border-b-2 border-emerald-400 pb-0.5' : 'hover:text-white'}`}
            >
              ADMIN LOGIN
            </button>
            <button 
              onClick={() => setActivePage('contact')} 
              className={`transition ${activePage === 'contact' ? 'text-emerald-400 border-b-2 border-emerald-400 pb-0.5' : 'hover:text-white'}`}
            >
              CONTACT ME
            </button>
          </div>
            

          <button 
            onClick={() => setActivePage('contact')}
            className="px-5 py-2 bg-emerald-500 hover:bg-emerald-600 text-black font-semibold text-sm rounded-full shadow-md transition transform hover:scale-105 ml-auto md:ml-0"
          >
            Hire Me
          </button>
        </nav>
      </header>

      {/* ================= DYNAMIC MIDDLE CONTENT ================= */}
      <div className="pt-4">
        {renderMiddleContent()}
      </div>

      {/* ================= PERMANENT FOOTER ================= */}
      {/* ================= PERMANENT FOOTER ================= */}
    <footer className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[90%] xl:w-[85%] pointer-events-none">
    <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 p-3.5 border border-gray-800/60 bg-[#050911]/90 backdrop-blur-md rounded-xl text-[11px] text-gray-500 pointer-events-auto shadow-xl shadow-black/40">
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

export default App

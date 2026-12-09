import React from 'react';
import heroImg from './assets/MyProfessionalPic.png';
import logoImg from './assets/Logo.png';





export default function HeroSection({ setActivePage}) {
  return (
    <div className="min-h-screen bg-[#030712] text-white font-sans selection:bg-emerald-500 selection:text-black">
      
      {/* 1. NAVBAR */}
      {/* I swifted the navbar to be a permanent component in App.jsx, so it doesn't need to be repeated here. */}
      

      {/* 2. HERO CONTENT SECTION */}
      <main className="w-full max-w-[90%] xl:max-w-[85%] mx-auto px-6 pt-28 pb-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center min-h-[55vh]">
        
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4 z-10">
          <div className="space-y-1">
            <h4 className="text-emerald-400 text-base font-medium tracking-wide">Hello, I'm</h4>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Ravichandra <br />
              <span className="text-emerald-400">Karella</span>
            </h1>
          </div>

          {/* Tag Badges */}
          <div className="flex flex-wrap gap-2 text-xs  font-medium text-gray-300">
            <span className="px-4 py-1.5 rounded-full border border-gray-800 bg-[#0b0f19]">Full Stack Developer</span>
            <span className="px-4 py-1.5 rounded-full border border-gray-800 bg-[#0b0f19]">AI Enthusiast</span>
            <span className="px-4 py-1.5 rounded-full border border-gray-800 bg-[#0b0f19]">Vibe Coder</span>
          </div>

          {/* Description */}
          <p className="text-gray-400 max-w-xl text-base md:text-lg leading-relaxed">
            I build modern web applications and AI-powered solutions that solve real-world problems and create meaningful impact.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl shadow-lg shadow-emerald-600/10 transition">
              <a href="http://localhost:8080/api/assets/file/7?mode=download"
              download="K_H_V_Ravichandra1.pdf">
              <i className="fa-solid fa-download"></i>
              Download Resume
              </a> 
            </button>
            <button 
              onClick={() => setActivePage('projects')} 
              className="relative z-50 pointer-events-auto flex items-center gap-2 px-6 py-3 border border-gray-700 hover:border-emerald-500 bg-[#0b0f19]/50 hover:bg-[#0b0f19] text-white font-medium rounded-xl transition group">
              View My Work
              <i className="fa-solid fa-arrow-right transition-transform group-hover:translate-x-1"></i>
            </button>
          </div>

          {/* Social Media Links */}
          <div className="pt-4 space-y-3">
            <p className="text-sm text-gray-500 font-medium tracking-wide">Connect with me</p>
            <div className="flex gap-3">
              <a href="https://www.linkedin.com/in/ravichandra-karella-60a11323a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank" rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center bg-[#0b0f19] border border-gray-800 rounded-xl text-blue-500 hover:bg-blue-500/10 transition text-lg">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="https://github.com/RAVIchandra1705"
                target="_blank" rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center bg-[#0b0f19] border border-gray-800 rounded-xl text-white hover:bg-white/10 transition text-lg">
                <i className="fa-brands fa-github"></i>
              </a>
              <a href="https://discord.gg/SPYD8DxXE"
                target="_blank" rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center bg-[#0b0f19] border border-gray-800 rounded-xl text-orange-400 hover:bg-orange-400/10 transition text-lg">
                <i className="fa-brands fa-discord"></i>
              </a>
              <a href="https://www.instagram.com/ravichandra-karella/"
                target="_blank" rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center bg-[#0b0f19] border border-gray-800 rounded-xl text-pink-500 hover:bg-pink-500/10 transition text-lg">
                <i className="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Right Content (Profile Image & Visual Graphics) */}
        <div className="lg:col-span-5 relative flex justify-center items-center h-full min-h-[400px]">
          <div className="absolute w-[350px] h-[350px] md:w-[450px] md:h-[450px] rounded-full border border-dashed border-gray-800/60 animate-spin-slow"></div>
          <div className="absolute w-[280px] h-[280px] md:w-[360px] md:h-[360px] rounded-full bg-gradient-to-tr from-emerald-500/20 to-blue-500/10 blur-2xl opacity-60"></div>
          
          {/* Floating Tech Badges */}
          <div className="absolute top-1/4 left-4 w-11 h-11 flex items-center justify-center bg-[#0b0f19]/90 border border-gray-800 text-emerald-400 rounded-xl shadow-2xl z-20 text-lg">
            <i className="fa-solid fa-code"></i>
          </div>
          <div className="absolute top-1/2 right-4 w-11 h-11 flex items-center justify-center bg-[#0b0f19]/90 border border-gray-800 text-purple-400 rounded-xl shadow-2xl z-20 text-lg">
            <i className="fa-solid fa-brain"></i>
          </div>
          <div className="absolute bottom-1/4 left-12 w-11 h-11 flex items-center justify-center bg-[#0b0f19]/90 border border-gray-800 text-blue-400 rounded-xl shadow-2xl z-20 text-lg">
            <i className="fa-solid fa-database"></i>
          </div>

          {/* Profile Picture */}
          <div className="relative w-[320px] h-[300px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden border-2 border-emerald-500/30 z-10 bg-gradient-to-b from-transparent to-[#030712]">

          <img
          src={heroImg}
          alt="Ravichandra Karella"
          className=" h-full w-full object-cover object-[50% - 20%] filter contrast-105"
          />

          </div>
        </div>
      </main>

      {/* 3. CORE SERVICE CARD HIGHLIGHTS */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6 bg-[#060b13] border border-gray-800/80 rounded-2xl">
          
          {/* Card 1 */}
          <div className="p-5 space-y-3 group hover:bg-[#0b121f] rounded-xl transition-all duration-300">
            <div className="text-emerald-400 text-xl"><i className="fa-solid fa-code"></i></div>
            <h3 className="font-bold text-base text-gray-100">Full Stack Development</h3>
            <p className="text-xs text-gray-400 leading-relaxed">Building scalable web apps using Java, Spring Boot, and modern frontend technologies.</p>
          </div>

          {/* Card 2 */}
          <div className="p-5 space-y-3 group hover:bg-[#0b121f] rounded-xl transition-all duration-300">
            <div className="text-purple-400 text-xl"><i className="fa-solid fa-brain"></i></div>
            <h3 className="font-bold text-base text-gray-100">AI & Machine Learning</h3>
            <p className="text-xs text-gray-400 leading-relaxed">Working with AI models for product correctness, predictions, and intelligent automation.</p>
          </div>

          {/* Card 3 */}
          <div className="p-5 space-y-3 group hover:bg-[#0b121f] rounded-xl transition-all duration-300">
            <div className="text-blue-400 text-xl"><i className="fa-solid fa-database"></i></div>
            <h3 className="font-bold text-base text-gray-100">Backend Expertise</h3>
            <p className="text-xs text-gray-400 leading-relaxed">RESTful APIs, Microservices, Database design, and efficient server-side solutions.</p>
          </div>

          {/* Card 4 */}
          <div className="p-5 space-y-3 group hover:bg-[#0b121f] rounded-xl transition-all duration-300">
            <div className="text-amber-400 text-xl"><i className="fa-solid fa-bolt"></i></div>
            <h3 className="font-bold text-base text-gray-100">Problem Solver</h3>
            <p className="text-xs text-gray-400 leading-relaxed">Passionate about solving real-world problems with clean, efficient and impactful code.</p>
          </div>

        </div>
      </section>

     
      {/* 4. FOOTER 
      <footer className="max-w-7xl mx-auto px-6 pb-12 pt-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-5 border border-gray-800/60 bg-[#050911] rounded-xl text-xs text-gray-500">
          <p>© 2026 Ravichandra Karella. All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-1.5 hover:text-white transition text-blue-500"><i className="fa-brands fa-linkedin-in"></i> <span className="text-gray-500 hover:text-white">LinkedIn</span></a>
            <a href="#" className="flex items-center gap-1.5 hover:text-white transition text-white"><i className="fa-brands fa-github"></i> <span className="text-gray-500 hover:text-white">GitHub</span></a>
            <a href="#" className="flex items-center gap-1.5 hover:text-white transition text-orange-400"><i className="fa-brands fa-slack"></i> <span className="text-gray-500 hover:text-white">Slack</span></a>
            <a href="#" className="flex items-center gap-1.5 hover:text-white transition text-pink-500"><i className="fa-brands fa-instagram"></i> <span className="text-gray-500 hover:text-white">Instagram</span></a>
          </div>
        </div>
      </footer> */}

    </div>
  );
}
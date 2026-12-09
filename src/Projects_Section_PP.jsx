import React, { useState } from 'react';

import HMSImg from './assets/Project_Images/HMS_Img.png';
import SRMSImg from './assets/Project_Images/StudentRMSImg.png';
import AIAssistantImg from './assets/Project_Images/ChatAssistanceImg.png';
import ECommerceImg from './assets/Project_Images/E_CommerceImg.png';
import AirLineResImg from './assets/Project_Images/AirLineResImg.png';
import NetflixImg from './assets/Project_Images/Netflix_Img.png';
import AirBnbImg from './assets/Project_Images/AirBnbImg.png';
import libraryManagementImg from './assets/Project_Images/LibMSImg.png';

// 🔑 IMPORT YOUR LOCAL IMAGES HERE (Replace these placeholder variables with your asset paths if needed)
const srmsImg = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=80";
const taskImg = "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&w=500&q=80";
const aiChatImg = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=500&q=80";
const nexStoreImg = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=80";

export default function Projects_AP_view({ setActivePage }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Project Collection Data Structure matching your image layout tokens
  const projectsData = [
    {
      id: 1,
      title: "Hospital Management System",
      description: "A full-stack application with Admin management, Patient Details and Appointment Scheduling, Doctor Management and Medical Records, and secure payments.",
      image: HMSImg,
      category: "Other",
      tags: ["HTML", "CSS", "JavaScript", "LocalStorage","Java","MySQL","MongoDB","JDBC","Git","GitHub"],
      borderColor: "hover:border-purple-500/30",
    },
    {
      id: 2,
      title: "Student Result Management System",
      description: "A web application for managing student results with user authentication and reporting features as well as they can view their performance and Marks along with Rank.",
      image: SRMSImg,
      category: "Web Development",
      tags: ["HTML", "TailwindCSS", "JavaScript", "React","Java","MySQL","MongoDB","Git","GitHub"],
      borderColor: "hover:border-emerald-500/30",
     
    },
    {
      id: 3,
      title: "AI Chat Assistant",
      description: "An AI-powered chat application using OpenAI API with a modern and responsive UI.",
      image: AIAssistantImg,
      category: "AI / Machine Learning",
      tags: ["Reactjs", "OpenAI API", "Tailwind", "Deep Neural Networks"],
      borderColor: "hover:border-purple-500/30",
    },
    {
      id: 4,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce platform with product management, cart, checkout, and secure payments.",
      image: ECommerceImg,
      category: "Web Development",
      tags: ["HTML","CSS", "ReactJS","Java", "MySQl","Spring Boot","MongoDB", "Tailwind","Git","GitHub"],
      borderColor: "hover:border-emerald-500/30",
    },

    {
      id: 5,
      title: "Airline Reservation System",
      description: "A full-stack application for managing airline reservations with user authentication, flight search, and booking features.",
      image: AirLineResImg,
      category: "Data / Database",
      tags: ["HTML", "React","Java","MySQL",  "Tailwind"],
      borderColor: "hover:border-emerald-500/30",
    },

    {
      id: 6,
      title: "Netflix Clone",
      description: "A responsive clone of the popular streaming service with a modern UI and seamless user experience.",
      image: NetflixImg,
      category: "Web Development",
      tags: ["React", "JavaScript", "MongoDB", "Tailwind","Spring & Spring Boot","Git","GitHub"],
      borderColor: "hover:border-emerald-500/30",
    },

    {
      id: 7,
      title: "Airbnb Clone",
      description: "A responsive clone of the popular accommodation booking platform with a modern UI and seamless user experience.",
      image: AirBnbImg,
      category: "Web Development",
      tags: ["HTML","React", "JavaScript", "MongoDB", "Tailwind","Spring & Spring Boot","Git","GitHub"],
      borderColor: "hover:border-emerald-500/30",
    },

    {
      id: 8,
      title: "Library Management System",
      description: "Developed a comprehensive library management system with user authentication, book inventory management, and borrowing tracking features.",
      image: libraryManagementImg,
      category: "Web Development",
      tags: ["HTML","CSS", "ReactJS","Java", "MySQl","Spring Boot","MongoDB", "Tailwind","Git","GitHub"],
      borderColor: "hover:border-emerald-500/30",
    }
  ];

  // Filter Engine Logic
  const filteredProjects = projectsData.filter(project => {
    const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="w-full max-w-[90%] xl:max-w-[85%] mx-auto px-2 pt-36 pb-24 h-[calc(100vh-170px)] min-h-0 overflow-y-auto scrollbar-none flex flex-col gap-8">
      
      {/* ================= HEADER SECTION WITH HERO BANNER MATRIX ================= */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center w-full">
        {/* Left Headline Context */}
        <div className="md:col-span-7 space-y-4">
          <button 
            onClick={() => setActivePage('projects')} 
            className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-emerald-400 transition"
          >
            <i className="fa-solid fa-arrow-left"></i> Back to Dashboard
          </button>
          <div>
            <span className="text-emerald-400 font-bold text-sm tracking-wide block mb-1">My Work</span>
            <h1 className="text-3xl md:text-4xl font-black text-gray-100 tracking-tight">
              Professional <span className="text-emerald-400">Projects</span>
            </h1>
          </div>
          <p className="text-sm text-gray-400 font-medium leading-relaxed max-w-xl">
            These projects reflect my learning journey, problem-solving skills, and ability to 
            build impactful solutions with modern technologies.
          </p>
        </div>

        {/* Right Academic Floating Graphics Illustration */}
        <div className="md:col-span-5 flex justify-center md:justify-end relative h-48">
          <div className="relative w-72 h-full flex items-center justify-center">
            {/* Background Tech Rings */}
            <div className="absolute w-64 h-32 border border-emerald-500/10 rounded-full rotate-[-15deg] animate-pulse"></div>
            <div className="absolute w-56 h-40 border border-purple-500/10 rounded-full rotate-[35deg]"></div>
            
            {/* Floating Floating Stacked Books / Graduation Cap Illustration Metaphor */}
            <div className="relative text-[#0b1322] drop-shadow-[0_15px_30px_rgba(16,185,129,0.15)] transform hover:scale-105 transition duration-500">
              <i className="fa-solid fa-graduation-cap text-6xl text-purple-400 absolute -top-8 -left-4 rotate-[-12deg] z-10"></i>
              <i className="fa-solid fa-book-bookmark text-7xl text-emerald-500/90 absolute top-2 left-2"></i>
              <i className="fa-solid fa-book text-8xl text-indigo-950"></i>
            </div>
            
            {/* Micro Icon Badges */}
            <span className="absolute top-4 right-8 w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 text-xs shadow-md"><i className="fa-solid fa-graduation-cap"></i></span>
            <span className="absolute bottom-6 left-4 w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-xs shadow-md"><i className="fa-solid fa-code"></i></span>
            <span className="absolute bottom-12 right-6 w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 text-xs shadow-md"><i className="fa-solid fa-database"></i></span>
          </div>
        </div>
      </div>

      {/* ================= CONTROLS ROW: FILTER TAGS & SEARCH ENGINE ================= */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-gray-800/60 pb-4 w-full">
        {/* Left Side: Filter Buttons Stack */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { name: 'All', label: 'All Projects', icon: 'fa-table-cells-large' },
            { name: 'Web Development', label: 'Web Development', icon: 'fa-globe' },
            { name: 'AI / Machine Learning', label: 'AI / Machine Learning', icon: 'fa-brain' },
            { name: 'Data / Database', label: 'Data / Database', icon: 'fa-database' },
            { name: 'Other', label: 'Other', icon: 'fa-layer-group' }
          ].map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl border transition-all duration-300 ${
                activeCategory === cat.name
                  ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-md shadow-emerald-950/20'
                  : 'bg-[#060b13] border-gray-800/80 text-gray-400 hover:text-white hover:border-gray-700'
              }`}
            >
              <i className={`fa-solid ${cat.icon} text-[11px]`}></i>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Right Side: Input Search Input */}
        <div className="relative max-w-xs w-full">
          <i className="fa-solid fa-magnifying-glass absolute right-3.5 top-3.5 text-gray-600 text-xs"></i>
          <input 
            type="text" 
            placeholder="Search projects..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-4 pr-10 py-2.5 bg-[#060b13] border border-gray-800 focus:border-emerald-500/40 rounded-xl text-xs text-gray-300 placeholder-gray-600 focus:outline-none transition duration-200"
          />
        </div>
      </div>

      {/* ================= DYNAMIC PROJECTS GRID SYSTEM ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <div 
              key={project.id} 
              className={`p-5 bg-[#060b13] border border-gray-800/60 ${project.borderColor} rounded-2xl shadow-lg flex flex-col md:flex-row gap-5 items-center transition-all duration-300 w-full`}
            >
              {/* Left Side: Layout Preview Box */}
              <div className="w-full md:w-[45%] aspect-[4/3] rounded-xl overflow-hidden bg-gray-900 border border-gray-800 relative flex-shrink-0 shadow-md">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Right Side: Information Matrix */}
              <div className="flex flex-col justify-between h-full w-full space-y-4">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-gray-100 leading-snug tracking-wide">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-medium">
                    {project.description}
                  </p>
                  
                  {/* Technology Badges Row */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag, idx) => (
                      <span 
                        key={idx} 
                        className="px-2.5 py-0.5 text-[10px] font-bold text-amber-500/90 bg-amber-500/[0.03] border border-amber-500/10 rounded-md tracking-wide"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action Controls Grid */}
                <div className="grid grid-cols-4 gap-1 pt-2 border-t border-gray-900 w-full">
                  <button className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-emerald-400 transition py-1 group">
                    <i className="fa-solid fa-circle-info text-xs transition-transform group-hover:scale-110"></i>
                    <span className="text-[10px] font-bold">About</span>
                  </button>
                  <a href="#" className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-emerald-400 transition py-1 group">
                    <i className="fa-brands fa-github text-xs transition-transform group-hover:scale-110"></i>
                    <span className="text-[10px] font-bold">GitHub</span>
                  </a>
                  <a href="#" className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-emerald-400 transition py-1 group">
                    <i className="fa-regular fa-file-lines text-xs transition-transform group-hover:scale-110"></i>
                    <span className="text-[10px] font-bold">Docs</span>
                  </a>
                  <a href="#" className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-emerald-400 transition py-1 group">
                    <i className="fa-regular fa-circle-play text-xs transition-transform group-hover:scale-110"></i>
                    <span className="text-[10px] font-bold">Live Demo</span>
                  </a>
                </div>
              </div>

            </div>
          ))
        ) : (
          /* Empty Search Fallback Notice State */
          <div className="col-span-1 xl:col-span-2 text-center py-12 border border-dashed border-gray-800/80 rounded-2xl bg-[#060b13]/40">
            <i className="fa-regular fa-folder-open text-gray-700 text-3xl mb-2 block"></i>
            <p className="text-xs font-bold text-gray-500">No projects found matching your layout filters.</p>
          </div>
        )}
      </div>

    </main>
  );
}
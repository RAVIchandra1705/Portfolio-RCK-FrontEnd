import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import PCMImg from './assets/Project_Images/Product_Recognition_Project.png';
import trafficImg from './assets/Project_Images/Traffic_Sign_Recognition_Project.png';
import foodRunnerImg from './assets/Project_Images/Food_Runner_Project.png';
import CMSImg from './assets/Project_Images/CMS_Img.png';

export default function Projects_AP_view({ setActivePage }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  // Academic Project Collection Data Structure with Development/Deployment Status
  const projectsData = [
    {
      id: 1,
      title: "Product Correctness on Marketplace Through Logo Detection",
      description: "AI-powered marketplace verification system that detects product logos to identify counterfeit and incorrect products.",
      image: PCMImg,
      category: "AI / Machine Learning",
      stage: "Deployment Stage",
      statusMessage: "This AI & Deep Learning research project is built and currently being packaged for web inference deployment. Full documentation and live demo links will be published shortly!",
      tags: ["HTML", "CSS", "JavaScript", "Python", "AI/ML", "Deep Learning", "ANN", "OpenCV", "TensorFlow"],
      borderColor: "hover:border-emerald-500/30",
    },
    {
      id: 2,
      title: "Traffic Sign Recognition System",
      description: "An AI system trained with Convolutional Neural Networks to detect, analyze, and safely classify real-time traffic signs on roads.",
      image: trafficImg,
      category: "AI / Machine Learning",
      stage: "Deployment Stage",
      statusMessage: "The CNN Traffic Sign Recognition model is trained and evaluated; currently preparing an interactive web interface for live image testing.",
      tags: ["HTML", "CSS", "JavaScript", "Python", "Deep Learning", "ANN", "OpenCV", "TensorFlow"],
      borderColor: "hover:border-purple-500/30",
    },
    {
      id: 3,
      title: "Food Runner – Android Ordering App",
      description: "An Android ordering application built with Kotlin to process restaurant menu feeds, cart items, and order history.",
      image: foodRunnerImg,
      category: "Android Development",
      stage: "Under Development",
      statusMessage: "The Food Runner Android application is currently undergoing UI refinements and APK packaging before publishing to GitHub.",
      tags: ["Kotlin", "Android Studio", "Java", "XML", "JSON", "Git", "GitHub"],
      borderColor: "hover:border-purple-500/30",
    },
    {
      id: 4,
      title: "Crime Management System",
      description: "A web-based crime management system built with JavaScript and Java for efficient tracking of crime details, complaints, and case management.",
      image: CMSImg,
      category: "Web Development",
      stage: "Deployment Stage",
      statusMessage: "The Crime Management System is currently in the deployment stage—migrating its MySQL schema and Java servlet endpoints for live demonstration.",
      tags: ["HTML", "CSS", "JavaScript", "Java", "MySQL", "JDBC", "Git", "GitHub"],
      borderColor: "hover:border-emerald-500/30",
    }
  ];

  // Filter Engine Logic
  const filteredProjects = projectsData.filter((project) => {
    const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleOpenModal = (e, project) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setSelectedProject(project);
  };

  return (
    <main className="w-full max-w-7xl xl:max-w-[85%] mx-auto px-4 sm:px-6 lg:px-2 pt-24 md:pt-32 pb-24 h-auto lg:h-[calc(100vh-170px)] min-h-0 overflow-visible lg:overflow-y-auto scrollbar-none flex flex-col gap-6 sm:gap-8 relative">
      
      {/* ================= HEADER SECTION WITH HERO BANNER MATRIX ================= */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center w-full">
        {/* Left Headline Context */}
        <div className="md:col-span-7 space-y-3 sm:space-y-4">
          <button 
            type="button"
            onClick={() => setActivePage('projects')} 
            className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-emerald-400 transition"
          >
            <i className="fa-solid fa-arrow-left"></i> Back to All Projects
          </button>
          <div>
            <span className="text-emerald-400 font-bold text-sm tracking-wide block mb-1">My Work</span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-100 tracking-tight">
              Academic <span className="text-emerald-400">Projects</span>
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-400 font-medium leading-relaxed max-w-xl">
            These projects reflect my learning journey, problem-solving skills, and ability to 
            build impactful solutions with modern technologies. Click any project card to view its current status.
          </p>
        </div>

        {/* Right Academic Floating Graphics Illustration */}
        <div className="hidden md:flex md:col-span-5 justify-end relative h-44">
          <div className="relative w-72 h-full flex items-center justify-center">
            <div className="absolute w-64 h-32 border border-emerald-500/10 rounded-full rotate-[-15deg] animate-pulse"></div>
            <div className="absolute w-56 h-40 border border-purple-500/10 rounded-full rotate-[35deg]"></div>
            
            <div className="relative text-[#0b1322] drop-shadow-[0_15px_30px_rgba(16,185,129,0.15)] transform hover:scale-105 transition duration-500">
              <i className="fa-solid fa-graduation-cap text-6xl text-purple-400 absolute -top-8 -left-4 rotate-[-12deg] z-10"></i>
              <i className="fa-solid fa-book-bookmark text-7xl text-emerald-500/90 absolute top-2 left-2"></i>
              <i className="fa-solid fa-book text-8xl text-indigo-950"></i>
            </div>
            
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
            { name: 'AI / Machine Learning', label: 'AI / Machine Learning', icon: 'fa-brain' },
            { name: 'Web Development', label: 'Web Development', icon: 'fa-globe' },
            { name: 'Android Development', label: 'Android Development', icon: 'fa-mobile-screen-button' },
          ].map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => setActiveCategory(cat.name)}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs font-bold rounded-xl border transition-all duration-300 ${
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
        <div className="relative w-full md:max-w-xs">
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
              onClick={(e) => handleOpenModal(e, project)}
              className={`p-4 sm:p-5 bg-[#060b13] border border-gray-800/60 ${project.borderColor} rounded-2xl shadow-lg flex flex-col md:flex-row gap-4 sm:gap-5 items-center transition-all duration-300 w-full cursor-pointer group`}
            >
              {/* Left Side: Layout Preview Box */}
              <div className="w-full md:w-[45%] aspect-[16/9] md:aspect-[4/3] rounded-xl overflow-hidden bg-gray-900 border border-gray-800 relative flex-shrink-0 shadow-md">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Right Side: Information Matrix */}
              <div className="flex flex-col justify-between h-full w-full space-y-4">
                <div className="space-y-2">
                  <h3 className="text-sm sm:text-base font-bold text-gray-100 group-hover:text-emerald-400 transition leading-snug tracking-wide">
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
                  <button
                    type="button"
                    onClick={(e) => handleOpenModal(e, project)}
                    className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-emerald-400 transition py-1 group/btn"
                  >
                    <i className="fa-solid fa-circle-info text-xs transition-transform group-hover/btn:scale-110"></i>
                    <span className="text-[10px] font-bold">Details</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleOpenModal(e, project)}
                    className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-emerald-400 transition py-1 group/btn"
                  >
                    <i className="fa-brands fa-github text-xs transition-transform group-hover/btn:scale-110"></i>
                    <span className="text-[10px] font-bold">GitHub</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleOpenModal(e, project)}
                    className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-emerald-400 transition py-1 group/btn"
                  >
                    <i className="fa-regular fa-file-lines text-xs transition-transform group-hover/btn:scale-110"></i>
                    <span className="text-[10px] font-bold">Docs</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleOpenModal(e, project)}
                    className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-emerald-400 transition py-1 group/btn"
                  >
                    <i className="fa-regular fa-circle-play text-xs transition-transform group-hover/btn:scale-110"></i>
                    <span className="text-[10px] font-bold">Live Demo</span>
                  </button>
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

      {/* ================= PROJECT STATUS POPUP MODAL (PORTAL) ================= */}
      {selectedProject &&
        createPortal(
          <div
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md p-6 bg-[#060b13] border border-purple-500/40 rounded-2xl shadow-2xl shadow-purple-950/40 space-y-4 relative"
            >
              {/* Top Close Button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:border-gray-700 transition"
              >
                <i className="fa-solid fa-xmark text-sm"></i>
              </button>

              {/* Status Badge & Category */}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                    selectedProject.stage === 'Deployment Stage'
                      ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  }`}
                >
                  <i
                    className={`fa-solid ${
                      selectedProject.stage === 'Deployment Stage' ? 'fa-rocket' : 'fa-code-branch'
                    } text-[11px]`}
                  ></i>
                  {selectedProject.stage}
                </span>
                <span className="text-[11px] font-semibold text-gray-500">
                  {selectedProject.category}
                </span>
              </div>

              {/* Project Title & Message */}
              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug pr-6">
                  {selectedProject.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed bg-[#0b111e]/80 p-3.5 rounded-xl border border-gray-800/80">
                  {selectedProject.statusMessage}
                </p>
              </div>

              {/* Footer Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-gray-900 hover:bg-gray-800 text-gray-300 border border-gray-800 transition"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProject(null);
                    setActivePage('contact');
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20 transition flex items-center gap-1.5"
                >
                  <i className="fa-solid fa-envelope text-[11px]"></i>
                  Request Early Demo
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

    </main>
  );
}
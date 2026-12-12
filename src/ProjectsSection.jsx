import React, { useState } from 'react';
import srmsImg from './assets/Project_Images/Product_Recognition_Project.png';
import trafficImg from './assets/Project_Images/Traffic_Sign_Recognition_Project.png';
import foodRunnerImg from './assets/Project_Images/Food_Runner_Project.png';
import CMSImg from './assets/Project_Images/CMS_Img.png';

import HMSImg from './assets/Project_Images/HMS_Img.png';
import SRMSImg from './assets/Project_Images/StudentRMSImg.png';
import AIAssistantImg from './assets/Project_Images/ChatAssistanceImg.png';
import ECommerceImg from './assets/Project_Images/E_CommerceImg.png';
import AirLineResImg from './assets/Project_Images/AirLineResImg.png';
import NetflixImg from './assets/Project_Images/Netflix_Img.png';
import AirBnbImg from './assets/Project_Images/AirBnbImg.png';
import libraryManagementImg from './assets/Project_Images/LibMSImg.png';

// Mock images placeholders - Replace these with your actual local project screenshots
// const nexStoreImg = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=80";
// const aiChatImg = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=500&q=80";
//const srmsImg = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=80";
//const taskImg = "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&w=500&q=80";


// Keep your existing image imports here (HMSImg, SRMSImg, AIAssistantImg, etc.)

export default function ProjectsSection({ setActivePage }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const openStatusModal = (e, title, category, stage, customMessage) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setSelectedProject({
      title,
      category,
      stage,
      message: customMessage,
    });
  };

  return (
    /* Layout Container:
       - Mobile (< 1024px): Natural height (h-auto) so vertical scrolling works smoothly.
       - Desktop (>= 1024px): Locked viewport height (lg:h-[calc(100vh-170px)]) with internal scroll.
    */
    <main className="w-full max-w-7xl xl:max-w-[85%] mx-auto px-4 sm:px-6 lg:px-2 pt-24 md:pt-32 pb-24 h-auto lg:h-[calc(100vh-170px)] min-h-0 overflow-visible lg:overflow-y-auto scrollbar-none flex flex-col gap-6 relative">
      
      {/* SECTION: Hero Title Banner Area */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 flex-shrink-0 relative">
        <div className="space-y-1 z-10">
          <h4 className="text-emerald-400 text-sm font-bold tracking-wide">My Work</h4>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">Projects</h1>
          <p className="text-gray-400 text-xs md:text-sm max-w-xl leading-relaxed">
            Here are some of the projects I have worked on. Each project represents my skills, dedication, and passion for building solutions. Click any project card to view its current development status.
          </p>
        </div>
        
        {/* Decorative Modern Tech Laptop Graphics Panel */}
        <div className="hidden md:block relative w-64 h-36 border border-gray-800 bg-[#060b13]/60 rounded-xl shadow-2xl overflow-hidden flex-shrink-0">
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-blue-500/5 opacity-40"></div>
          <div className="w-full h-full flex items-center justify-center text-emerald-500/20 text-4xl font-mono">
            {"</>"}
          </div>
        </div>
      </div>

      {/* ================= CATEGORY ROW 1: PROFESSIONAL PROJECTS ================= */}
      <div className="space-y-3 flex-shrink-0">
        <div className="flex items-center justify-between border-b border-gray-800 pb-2">
          <div className="flex items-center gap-2 text-sm font-bold text-gray-100">
            <span className="w-7 h-7 flex items-center justify-center bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400">
              <i className="fa-solid fa-briefcase text-xs"></i>
            </span>
            Professional <span className="text-emerald-400">Projects</span>
          </div>
          <button 
            onClick={() => setActivePage('projects_pp')}
            className="text-xs font-bold text-gray-500 hover:text-emerald-400 flex items-center gap-1 transition duration-300 group"
          >
            View All 
            <i className="fa-solid fa-arrow-right text-[10px] transition-transform group-hover:translate-x-0.5"></i>
          </button>
        </div>

        {/* Horizontal Scrolling Container for Professional Section */}
        <div className="flex flex-row gap-4 overflow-x-auto pb-3 scrollbar-none snap-x">
          
          {/* CARD 1: Hospital Management System */}
          <div
            onClick={(e) =>
              openStatusModal(
                e,
                'Hospital Management System',
                'Professional Project',
                'Deployment Stage',
                'This full-stack Hospital Management System has completed core feature implementation and is currently in the cloud deployment & final testing stage. Live preview and repository links will be published shortly!'
              )
            }
            className="w-[85vw] sm:w-[calc(50%-8px)] min-w-[290px] sm:min-w-[460px] p-4 bg-[#060b13] border border-emerald-500/10 hover:border-emerald-500/40 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-4 flex-shrink-0 transition duration-300 snap-start cursor-pointer group"
          >
            <div className="w-full sm:w-2/5 aspect-[16/9] sm:aspect-[4/3] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex-shrink-0">
              <img src={HMSImg} alt="Hospital Management System" className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex flex-col justify-between py-1 flex-grow">
              <div className="space-y-1.5">
                <h3 className="font-bold text-gray-100 group-hover:text-emerald-400 transition text-sm md:text-base">Hospital Management System</h3>
                <p className="text-xs text-gray-400 leading-normal">A full-stack application with Admin management, Patient Details and Appointment Scheduling, Doctor Management and Medical Records, and secure payments.</p>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold"> Front-End Technologies
                  <span className="px-2 py-0.5 rounded bg-sky-950/40 text-sky-400 border border-sky-500/20">HTML</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-400 border border-emerald-500/20">CSS</span>
                  <span className="px-2 py-0.5 rounded bg-green-950/40 text-green-400 border border-green-500/20">JavaScript</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold"> Back-End Technologies
                  <span className="px-2 py-0.5 rounded bg-sky-950/40 text-sky-400 border border-sky-500/20">Java</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-400 border border-emerald-500/20">Apache Tomcat Server</span>
                  <span className="px-2 py-0.5 rounded bg-green-950/40 text-green-400 border border-green-500/20">MongoDB</span>
                  <span className="px-2 py-0.5 rounded bg-sky-950/40 text-sky-400 border border-sky-500/20">MySQL</span>
                </div>
              </div>
              <div className="flex items-center gap-4 pt-2 text-[11px] font-bold text-gray-400">
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-solid fa-arrow-up-right-from-square"></i> Details</span>
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-brands fa-github"></i> GitHub</span>
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-solid fa-circle-play"></i> Live Demo</span>
              </div>
            </div>
          </div>

          {/* CARD 2: Student Result Management System */}
          <div
            onClick={(e) =>
              openStatusModal(
                e,
                'Student Result Management System',
                'Professional Project',
                'Deployment Stage',
                'The Student Result Management System is currently in the deployment and database optimization stage. Public demo and source links will be available soon!'
              )
            }
            className="w-[85vw] sm:w-[calc(50%-8px)] min-w-[290px] sm:min-w-[460px] p-4 bg-[#060b13] border border-emerald-500/10 hover:border-emerald-500/40 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-4 flex-shrink-0 transition duration-300 snap-start cursor-pointer group"
          >
            <div className="w-full sm:w-2/5 aspect-[16/9] sm:aspect-[4/3] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex-shrink-0">
              <img src={SRMSImg} alt="Student Result Management System" className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex flex-col justify-between py-1 flex-grow">
              <div className="space-y-1.5">
                <h3 className="font-bold text-gray-100 group-hover:text-emerald-400 transition text-sm md:text-base">Student Result Management System</h3>
                <p className="text-xs text-gray-400 leading-normal">A web application for managing student results with user authentication and reporting features as well as they can view their performance and Marks along with Rank.</p>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold"> Front-End Technologies
                  <span className="px-2 py-0.5 rounded bg-sky-950/40 text-sky-400 border border-sky-500/20">HTML</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-400 border border-emerald-500/20">TailwindCSS</span>
                  <span className="px-2 py-0.5 rounded bg-green-950/40 text-green-400 border border-green-500/20">JavaScript (or) React</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold"> Back-End Technologies
                  <span className="px-2 py-0.5 rounded bg-sky-950/40 text-sky-400 border border-sky-500/20">Java</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-400 border border-emerald-500/20">Apache Tomcat Server</span>
                  <span className="px-2 py-0.5 rounded bg-green-950/40 text-green-400 border border-green-500/20">MongoDB</span>
                  <span className="px-2 py-0.5 rounded bg-sky-950/40 text-sky-400 border border-sky-500/20">MySQL</span>
                </div>
              </div>
              <div className="flex items-center gap-4 pt-2 text-[11px] font-bold text-gray-400">
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-solid fa-arrow-up-right-from-square"></i> Details</span>
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-brands fa-github"></i> GitHub</span>
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-solid fa-circle-play"></i> Live Demo</span>
              </div>
            </div>
          </div>

          {/* CARD 3: AI Chat Assistant */}
          <div
            onClick={(e) =>
              openStatusModal(
                e,
                'AI Chat Assistant',
                'Professional Project',
                'Under Development',
                'This AI Chat Assistant is currently under active development—integrating prompt streaming, context memory, and response formatting. Check back soon for the live demo!'
              )
            }
            className="w-[85vw] sm:w-[calc(50%-8px)] min-w-[290px] sm:min-w-[460px] p-4 bg-[#060b13] border border-emerald-500/10 hover:border-emerald-500/40 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-4 flex-shrink-0 transition duration-300 snap-start cursor-pointer group"
          >
            <div className="w-full sm:w-2/5 aspect-[16/9] sm:aspect-[4/3] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex-shrink-0">
              <img src={AIAssistantImg} alt="AI Chat Assistant" className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex flex-col justify-between py-1 flex-grow">
              <div className="space-y-1.5">
                <h3 className="font-bold text-gray-100 group-hover:text-emerald-400 transition text-sm md:text-base">AI Chat Assistant</h3>
                <p className="text-xs text-gray-400 leading-normal">An AI-powered chat application using OpenAI API with a modern and responsive UI.</p>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold">
                  <span className="px-2 py-0.5 rounded bg-gray-800/60 text-gray-300 border border-gray-700">React Js</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-400 border border-emerald-500/20">OpenAI API</span>
                  <span className="px-2 py-0.5 rounded bg-sky-950/40 text-sky-400 border border-sky-500/20">Deep Neural Networks</span>
                </div>
              </div>
              <div className="flex items-center gap-4 pt-2 text-[11px] font-bold text-gray-400">
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-solid fa-arrow-up-right-from-square"></i> Details</span>
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-brands fa-github"></i> GitHub</span>
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-solid fa-circle-play"></i> Live Demo</span>
              </div>
            </div>
          </div>

          {/* CARD 4: E-Commerce Platform */}
          <div
            onClick={(e) =>
              openStatusModal(
                e,
                'E-Commerce Platform',
                'Professional Project',
                'Under Development',
                'This full-stack E-Commerce Platform is currently under active development—building Spring Boot REST APIs, cart state management, and checkout workflows.'
              )
            }
            className="w-[85vw] sm:w-[calc(50%-8px)] min-w-[290px] sm:min-w-[460px] p-4 bg-[#060b13] border border-emerald-500/10 hover:border-emerald-500/40 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-4 flex-shrink-0 transition duration-300 snap-start cursor-pointer group"
          >
            <div className="w-full sm:w-2/5 aspect-[16/9] sm:aspect-[4/3] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex-shrink-0">
              <img src={ECommerceImg} alt="E-Commerce Platform" className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex flex-col justify-between py-1 flex-grow">
              <div className="space-y-1.5">
                <h3 className="font-bold text-gray-100 group-hover:text-emerald-400 transition text-sm md:text-base">E-Commerce Platform</h3>
                <p className="text-xs text-gray-400 leading-normal">Developed a full-stack e-commerce platform with secure user authentication, product management, shopping cart, and order processing features.</p>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold">Front-End Technologies
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-400 border border-yellow-500/20">HTML</span>
                  <span className="px-2 py-0.5 rounded bg-red-950/40 text-red-400 border border-red-500/20">CSS</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/40 text-purple-400 border border-purple-500/20">JavaScript</span>
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-400 border border-yellow-500/20">ReactJS</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold">Back-End Technologies
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-400 border border-yellow-500/20">Java</span>
                  <span className="px-2 py-0.5 rounded bg-red-950/40 text-red-400 border border-red-500/20">Spring & SpringBoot</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/40 text-purple-400 border border-purple-500/20">Tomcat Server</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold">Database and Deployment Technologies
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-400 border border-yellow-500/20">MySQL</span>
                  <span className="px-2 py-0.5 rounded bg-red-950/40 text-red-400 border border-red-500/20">MongoDB</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/40 text-purple-400 border border-purple-500/20">Git & GitHub</span>
                </div>
              </div>
              <div className="flex items-center gap-4 pt-2 text-[11px] font-bold text-gray-400">
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-solid fa-arrow-up-right-from-square"></i> Details</span>
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-brands fa-github"></i> GitHub</span>
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-solid fa-circle-play"></i> Live Demo</span>
              </div>
            </div>
          </div>

          {/* CARD 5: AirLine Reservation System */}
          <div
            onClick={(e) =>
              openStatusModal(
                e,
                'AirLine Reservation System',
                'Professional Project',
                'Under Development',
                'The Airline Reservation System is currently under active development—implementing flight search filters, seat booking logic, and passenger ticket management.'
              )
            }
            className="w-[85vw] sm:w-[calc(50%-8px)] min-w-[290px] sm:min-w-[460px] p-4 bg-[#060b13] border border-emerald-500/10 hover:border-emerald-500/40 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-4 flex-shrink-0 transition duration-300 snap-start cursor-pointer group"
          >
            <div className="w-full sm:w-2/5 aspect-[16/9] sm:aspect-[4/3] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex-shrink-0">
              <img src={AirLineResImg} alt="AirLine Reservation System" className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex flex-col justify-between py-1 flex-grow">
              <div className="space-y-1.5">
                <h3 className="font-bold text-gray-100 group-hover:text-emerald-400 transition text-sm md:text-base">AirLine Reservation System</h3>
                <p className="text-xs text-gray-400 leading-normal">A full-stack application for managing airline reservations with user authentication, flight search, and booking features.</p>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold"> Front-End Technologies
                  <span className="px-2 py-0.5 rounded bg-sky-950/40 text-sky-400 border border-sky-500/20">HTML</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-400 border border-emerald-500/20">CSS</span>
                  <span className="px-2 py-0.5 rounded bg-green-950/40 text-green-400 border border-green-500/20">JavaScript (or) React</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold"> Back-End Technologies
                  <span className="px-2 py-0.5 rounded bg-sky-950/40 text-sky-400 border border-sky-500/20">Java</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-400 border border-emerald-500/20">Apache Tomcat Server</span>
                  <span className="px-2 py-0.5 rounded bg-green-950/40 text-green-400 border border-green-500/20">MongoDB</span>
                  <span className="px-2 py-0.5 rounded bg-sky-950/40 text-sky-400 border border-sky-500/20">MySQL</span>
                </div>
              </div>
              <div className="flex items-center gap-4 pt-2 text-[11px] font-bold text-gray-400">
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-solid fa-arrow-up-right-from-square"></i> Details</span>
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-brands fa-github"></i> GitHub</span>
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-solid fa-circle-play"></i> Live Demo</span>
              </div>
            </div>
          </div>

          {/* CARD 6: NetFlix Clone */}
          <div
            onClick={(e) =>
              openStatusModal(
                e,
                'NetFlix Clone',
                'Professional Project',
                'Deployment Stage',
                'The NetFlix Clone UI and backend media catalog are built and currently undergoing final responsive polish and cloud deployment.'
              )
            }
            className="w-[85vw] sm:w-[calc(50%-8px)] min-w-[290px] sm:min-w-[460px] p-4 bg-[#060b13] border border-emerald-500/10 hover:border-emerald-500/40 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-4 flex-shrink-0 transition duration-300 snap-start cursor-pointer group"
          >
            <div className="w-full sm:w-2/5 aspect-[16/9] sm:aspect-[4/3] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex-shrink-0">
              <img src={NetflixImg} alt="NetFlix Clone" className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex flex-col justify-between py-1 flex-grow">
              <div className="space-y-1.5">
                <h3 className="font-bold text-gray-100 group-hover:text-emerald-400 transition text-sm md:text-base">NetFlix Clone</h3>
                <p className="text-xs text-gray-400 leading-normal">A responsive clone of the popular streaming service with a modern UI and seamless user experience.</p>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold">Front-End Technologies
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-400 border border-yellow-500/20">HTML</span>
                  <span className="px-2 py-0.5 rounded bg-red-950/40 text-red-400 border border-red-500/20">TailwindCSS</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/40 text-purple-400 border border-purple-500/20">JavaScript</span>
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-400 border border-yellow-500/20">ReactJS</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold">Back-End Technologies
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-400 border border-yellow-500/20">Java</span>
                  <span className="px-2 py-0.5 rounded bg-red-950/40 text-red-400 border border-red-500/20">Spring & SpringBoot</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/40 text-purple-400 border border-purple-500/20">Tomcat Server</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold">Database and Deployment Technologies
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-400 border border-yellow-500/20">MySQL</span>
                  <span className="px-2 py-0.5 rounded bg-red-950/40 text-red-400 border border-red-500/20">MongoDB</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/40 text-purple-400 border border-purple-500/20">Git & GitHub</span>
                </div>
              </div>
              <div className="flex items-center gap-4 pt-2 text-[11px] font-bold text-gray-400">
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-solid fa-arrow-up-right-from-square"></i> Details</span>
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-brands fa-github"></i> GitHub</span>
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-solid fa-circle-play"></i> Live Demo</span>
              </div>
            </div>
          </div>

          {/* CARD 7: AirBnb Clone */}
          <div
            onClick={(e) =>
              openStatusModal(
                e,
                'AirBnb Clone',
                'Professional Project',
                'Under Development',
                'The AirBnb Clone is currently under development—building property listing filters, booking calendars, and Spring Boot backend endpoints.'
              )
            }
            className="w-[85vw] sm:w-[calc(50%-8px)] min-w-[290px] sm:min-w-[460px] p-4 bg-[#060b13] border border-emerald-500/10 hover:border-emerald-500/40 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-4 flex-shrink-0 transition duration-300 snap-start cursor-pointer group"
          >
            <div className="w-full sm:w-2/5 aspect-[16/9] sm:aspect-[4/3] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex-shrink-0">
              <img src={AirBnbImg} alt="AirBnb Clone" className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex flex-col justify-between py-1 flex-grow">
              <div className="space-y-1.5">
                <h3 className="font-bold text-gray-100 group-hover:text-emerald-400 transition text-sm md:text-base">AirBnb Clone</h3>
                <p className="text-xs text-gray-400 leading-normal">A responsive clone of the popular accommodation booking platform with a modern UI and seamless user experience.</p>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold">Front-End Technologies
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-400 border border-yellow-500/20">HTML</span>
                  <span className="px-2 py-0.5 rounded bg-red-950/40 text-red-400 border border-red-500/20">TailwindCSS</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/40 text-purple-400 border border-purple-500/20">JavaScript</span>
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-400 border border-yellow-500/20">ReactJS</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold">Back-End Technologies
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-400 border border-yellow-500/20">Java</span>
                  <span className="px-2 py-0.5 rounded bg-red-950/40 text-red-400 border border-red-500/20">Spring & SpringBoot</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/40 text-purple-400 border border-purple-500/20">Tomcat Server</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold">Database and Deployment Technologies
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-400 border border-yellow-500/20">MySQL</span>
                  <span className="px-2 py-0.5 rounded bg-red-950/40 text-red-400 border border-red-500/20">MongoDB</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/40 text-purple-400 border border-purple-500/20">Git & GitHub</span>
                </div>
              </div>
              <div className="flex items-center gap-4 pt-2 text-[11px] font-bold text-gray-400">
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-solid fa-arrow-up-right-from-square"></i> Details</span>
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-brands fa-github"></i> GitHub</span>
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-solid fa-circle-play"></i> Live Demo</span>
              </div>
            </div>
          </div>

          {/* CARD 8: Library Management System */}
          <div
            onClick={(e) =>
              openStatusModal(
                e,
                'Library Management System',
                'Professional Project',
                'Deployment Stage',
                'The Library Management System is currently in the deployment stage—finalizing cloud database configuration and live hosting.'
              )
            }
            className="w-[85vw] sm:w-[calc(50%-8px)] min-w-[290px] sm:min-w-[460px] p-4 bg-[#060b13] border border-emerald-500/10 hover:border-emerald-500/40 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-4 flex-shrink-0 transition duration-300 snap-start cursor-pointer group"
          >
            <div className="w-full sm:w-2/5 aspect-[16/9] sm:aspect-[4/3] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex-shrink-0">
              <img src={libraryManagementImg} alt="Library Management System" className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex flex-col justify-between py-1 flex-grow">
              <div className="space-y-1.5">
                <h3 className="font-bold text-gray-100 group-hover:text-emerald-400 transition text-sm md:text-base">Library Management System</h3>
                <p className="text-xs text-gray-400 leading-normal">Developed a comprehensive library management system with user authentication, book inventory management, and borrowing tracking features.</p>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold">Front-End Technologies
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-400 border border-yellow-500/20">HTML</span>
                  <span className="px-2 py-0.5 rounded bg-red-950/40 text-red-400 border border-red-500/20">CSS</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/40 text-purple-400 border border-purple-500/20">JavaScript</span>
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-400 border border-yellow-500/20">ReactJS</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold">Back-End Technologies
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-400 border border-yellow-500/20">Java</span>
                  <span className="px-2 py-0.5 rounded bg-red-950/40 text-red-400 border border-red-500/20">Spring & SpringBoot</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/40 text-purple-400 border border-purple-500/20">Tomcat Server</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold">Database and Deployment Technologies
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-400 border border-yellow-500/20">MySQL</span>
                  <span className="px-2 py-0.5 rounded bg-red-950/40 text-red-400 border border-red-500/20">MongoDB</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/40 text-purple-400 border border-purple-500/20">Git & GitHub</span>
                </div>
              </div>
              <div className="flex items-center gap-4 pt-2 text-[11px] font-bold text-gray-400">
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-solid fa-arrow-up-right-from-square"></i> Details</span>
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-brands fa-github"></i> GitHub</span>
                <span className="hover:text-emerald-400 transition flex items-center gap-1"><i className="fa-solid fa-circle-play"></i> Live Demo</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ================= CATEGORY ROW 2: ACADEMIC PROJECTS ================= */}
      <div className="space-y-3 flex-shrink-0">
        <div className="flex items-center justify-between border-b border-gray-800 pb-2">
          <div className="flex items-center gap-2 text-sm font-bold text-gray-100">
            <span className="w-7 h-7 flex items-center justify-center bg-purple-500/10 border border-purple-500/30 rounded-lg text-purple-400">
              <i className="fa-solid fa-graduation-cap text-xs"></i>
            </span>
            Academic <span className="text-purple-400">Projects</span>
          </div>
          <button 
            onClick={() => setActivePage('projects_ap')}
            className="text-xs font-bold text-gray-500 hover:text-purple-400 flex items-center gap-1 transition duration-300 group"
          >
            View All 
            <i className="fa-solid fa-arrow-right text-[10px] transition-transform group-hover:translate-x-0.5"></i>
          </button>
        </div>

        {/* Horizontal Scrolling Container for Academic Section */}
        <div className="flex flex-row gap-4 overflow-x-auto pb-3 scrollbar-none snap-x">
          
          {/* ACADEMIC CARD 1: Product Correctness on Marketplace through LOGO Detection */}
          <div
            onClick={(e) =>
              openStatusModal(
                e,
                'Product Correctness on Marketplace through LOGO Detection',
                'Academic Project',
                'Deployment Stage',
                'This AI/Deep Learning research project is built and currently being packaged for web inference deployment. Documentation and demo links will be published soon!'
              )
            }
            className="w-[85vw] sm:w-[calc(50%-8px)] min-w-[290px] sm:min-w-[460px] p-4 bg-[#060b13] border border-purple-500/10 hover:border-purple-500/40 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-4 flex-shrink-0 transition duration-300 snap-start cursor-pointer group"
          >
            <div className="w-full sm:w-2/5 aspect-[16/9] sm:aspect-[4/3] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex-shrink-0">
              <img src={srmsImg} alt="Product Correctness on Marketplace through LOGO Detection" className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex flex-col justify-between py-1 flex-grow">
              <div className="space-y-1.5">
                <h3 className="font-bold text-gray-100 group-hover:text-purple-400 transition text-sm md:text-base">Product Correctness on Marketplace through LOGO Detection</h3>
                <p className="text-xs text-gray-400 leading-normal">AI-powered marketplace verification system that detects product logos to identify counterfeit and incorrect products</p>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold"> Front-End Technologies
                  <span className="px-2 py-0.5 rounded bg-orange-950/40 text-orange-400 border border-orange-500/20">HTML</span>
                  <span className="px-2 py-0.5 rounded bg-blue-950/40 text-blue-400 border border-blue-500/20">CSS</span>
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-500 border border-yellow-500/20">JavaScript</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold"> AI and Back-End Technologies
                  <span className="px-2 py-0.5 rounded bg-orange-950/40 text-orange-400 border border-orange-500/20">Python</span>
                  <span className="px-2 py-0.5 rounded bg-blue-950/40 text-blue-400 border border-blue-500/20">AI/ML</span>
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-500 border border-yellow-500/20">Deep Learning</span>
                  <span className="px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-500 border border-yellow-500/20">ANN</span>
                </div>
              </div>
              <div className="flex items-center gap-4 pt-2 text-[11px] font-bold text-gray-400">
                <span className="hover:text-purple-400 transition flex items-center gap-1"><i className="fa-solid fa-arrow-up-right-from-square"></i> Details</span>
                <span className="hover:text-purple-400 transition flex items-center gap-1"><i className="fa-brands fa-github"></i> GitHub</span>
                <span className="hover:text-purple-400 transition flex items-center gap-1"><i className="fa-solid fa-circle-play"></i> Live Demo</span>
              </div>
            </div>
          </div>

          {/* ACADEMIC CARD 2: Traffic Sign Recognition System */}
          <div
            onClick={(e) =>
              openStatusModal(
                e,
                'Traffic Sign Recognition System',
                'Academic Project',
                'Deployment Stage',
                'The CNN Traffic Sign Recognition model is trained and evaluated; currently preparing an interactive web interface for live image testing.'
              )
            }
            className="w-[85vw] sm:w-[calc(50%-8px)] min-w-[290px] sm:min-w-[460px] p-4 bg-[#060b13] border border-purple-500/10 hover:border-purple-500/40 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-4 flex-shrink-0 transition duration-300 snap-start cursor-pointer group"
          >
            <div className="w-full sm:w-2/5 aspect-[16/9] sm:aspect-[4/3] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex-shrink-0">
              <img src={trafficImg} alt="Traffic Sign Recognition System" className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex flex-col justify-between py-1 flex-grow">
              <div className="space-y-1.5">
                <h3 className="font-bold text-gray-100 group-hover:text-purple-400 transition text-sm md:text-base">Traffic Sign Recognition System</h3>
                <p className="text-xs text-gray-400 leading-normal">An AI system trained to detect, analyze, and safely classify real-time traffic signs on roads.</p>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold"> Front-End Technologies
                  <span className="px-2 py-0.5 rounded bg-orange-950/40 text-orange-400 border border-orange-500/20">HTML</span>
                  <span className="px-2 py-0.5 rounded bg-blue-950/40 text-blue-400 border border-blue-500/20">CSS</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/40 text-purple-400 border border-purple-500/20">JavaScript</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold">AI and Back-End Technologies
                  <span className="px-2 py-0.5 rounded bg-orange-950/40 text-orange-400 border border-orange-500/20">Python</span>
                  <span className="px-2 py-0.5 rounded bg-blue-950/40 text-blue-400 border border-blue-500/20">Deep Learning</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/40 text-purple-400 border border-purple-500/20">OpenCV</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/40 text-purple-400 border border-purple-500/20">TensorFlow</span>
                </div>
              </div>
              <div className="flex items-center gap-4 pt-2 text-[11px] font-bold text-gray-400">
                <span className="hover:text-purple-400 transition flex items-center gap-1"><i className="fa-solid fa-arrow-up-right-from-square"></i> Details</span>
                <span className="hover:text-purple-400 transition flex items-center gap-1"><i className="fa-brands fa-github"></i> GitHub</span>
                <span className="hover:text-purple-400 transition flex items-center gap-1"><i className="fa-solid fa-circle-play"></i> Live Demo</span>
              </div>
            </div>
          </div>

          {/* ACADEMIC CARD 3: Food Runner Application */}
          <div
            onClick={(e) =>
              openStatusModal(
                e,
                'Food Runner Application',
                'Academic Project',
                'Under Development',
                'The Food Runner Android application is currently undergoing UI refinements and APK packaging before publishing to GitHub.'
              )
            }
            className="w-[85vw] sm:w-[calc(50%-8px)] min-w-[290px] sm:min-w-[460px] p-4 bg-[#060b13] border border-purple-500/10 hover:border-purple-500/40 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-4 flex-shrink-0 transition duration-300 snap-start cursor-pointer group"
          >
            <div className="w-full sm:w-2/5 aspect-[16/9] sm:aspect-[4/3] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex-shrink-0">
              <img src={foodRunnerImg} alt="Food Runner App" className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex flex-col justify-between py-1 flex-grow">
              <div className="space-y-1.5">
                <h3 className="font-bold text-gray-100 group-hover:text-purple-400 transition text-sm md:text-base">Food Runner Application</h3>
                <p className="text-xs text-gray-400 leading-normal">An Android ordering application built with Kotlin to process restaurant menu feeds and cart items.</p>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold"> Interface and Development Technologies
                  <span className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-400 border border-emerald-500/20">Kotlin</span>
                  <span className="px-2 py-0.5 rounded bg-blue-950/40 text-blue-400 border border-blue-500/20">Android Studio</span>
                  <span className="px-2 py-0.5 rounded bg-gray-800 text-gray-300 border border-gray-700">XML</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold"> Back-End and Database Technologies
                  <span className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-400 border border-emerald-500/20">Java</span>
                  <span className="px-2 py-0.5 rounded bg-blue-950/40 text-blue-400 border border-blue-500/20">SQLite</span>
                  <span className="px-2 py-0.5 rounded bg-gray-800 text-gray-300 border border-gray-700">JSON</span>
                  <span className="px-2 py-0.5 rounded bg-blue-950/40 text-blue-400 border border-blue-500/20">Git & GitHub</span>
                </div>
              </div>
              <div className="flex items-center gap-4 pt-2 text-[11px] font-bold text-gray-400">
                <span className="hover:text-purple-400 transition flex items-center gap-1"><i className="fa-solid fa-arrow-up-right-from-square"></i> Details</span>
                <span className="hover:text-purple-400 transition flex items-center gap-1"><i className="fa-brands fa-github"></i> GitHub</span>
                <span className="hover:text-purple-400 transition flex items-center gap-1"><i className="fa-solid fa-circle-play"></i> Live Demo</span>
              </div>
            </div>
          </div>

          {/* ACADEMIC CARD 4: Crime Management System */}
          <div
            onClick={(e) =>
              openStatusModal(
                e,
                'Crime Management System',
                'Academic Project',
                'Deployment Stage',
                'The Crime Management System is currently in the deployment stage—migrating its MySQL schema and Java servlet endpoints for live demonstration.'
              )
            }
            className="w-[85vw] sm:w-[calc(50%-8px)] min-w-[290px] sm:min-w-[460px] p-4 bg-[#060b13] border border-purple-500/10 hover:border-purple-500/40 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-4 flex-shrink-0 transition duration-300 snap-start cursor-pointer group"
          >
            <div className="w-full sm:w-2/5 aspect-[16/9] sm:aspect-[4/3] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex-shrink-0">
              <img src={CMSImg} alt="CMS" className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex flex-col justify-between py-1 flex-grow">
              <div className="space-y-1.5">
                <h3 className="font-bold text-gray-100 group-hover:text-purple-400 transition text-sm md:text-base">Crime Management System</h3>
                <p className="text-xs text-gray-400 leading-normal">A web-based crime management system built with JavaScript and Java for efficient tracking for crime details and complaining Case and management.</p>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold"> Front-End Technologies
                  <span className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-400 border border-emerald-500/20">HTML</span>
                  <span className="px-2 py-0.5 rounded bg-blue-950/40 text-blue-400 border border-blue-500/20">CSS</span>
                  <span className="px-2 py-0.5 rounded bg-gray-800 text-gray-300 border border-gray-700">JavaScript</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold"> Back-End and Database Technologies
                  <span className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-400 border border-emerald-500/20">Java</span>
                  <span className="px-2 py-0.5 rounded bg-blue-950/40 text-blue-400 border border-blue-500/20">MySQL</span>
                  <span className="px-2 py-0.5 rounded bg-gray-800 text-gray-300 border border-gray-700">JDBC</span>
                  <span className="px-2 py-0.5 rounded bg-blue-950/40 text-blue-400 border border-blue-500/20">Git & GitHub</span>
                </div>
              </div>
              <div className="flex items-center gap-4 pt-2 text-[11px] font-bold text-gray-400">
                <span className="hover:text-purple-400 transition flex items-center gap-1"><i className="fa-solid fa-arrow-up-right-from-square"></i> Details</span>
                <span className="hover:text-purple-400 transition flex items-center gap-1"><i className="fa-brands fa-github"></i> GitHub</span>
                <span className="hover:text-purple-400 transition flex items-center gap-1"><i className="fa-solid fa-circle-play"></i> Live Demo</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ================= PROJECT STATUS POPUP MODAL ================= */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md p-6 bg-[#060b13] border border-emerald-500/30 rounded-2xl shadow-2xl shadow-emerald-950/40 space-y-4 relative animate-fadeIn"
          >
            {/* Top Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:border-gray-700 transition"
            >
              <i className="fa-solid fa-xmark text-sm"></i>
            </button>

            {/* Status Badge */}
            <div className="flex items-center gap-2">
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
                {selectedProject.message}
              </p>
            </div>

            {/* Footer Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-gray-900 hover:bg-gray-800 text-gray-300 border border-gray-800 transition"
              >
                Close
              </button>
              <button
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
        </div>
      )}

    </main>
  );
}
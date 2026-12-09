import React from 'react';

import softwareImg from './assets/Certficates/SoftwareDevCertificate.png';

import AiInternImg from './assets/Certficates/AIIntern_certificate.png';

import AndroidDevImg from './assets/Certficates/AndroidAppCertificate.png';

import AWSworkshopImg from './assets/Certficates/AWS_Workshop_Certificate.png';

import PythonDataScienceImg from './assets/Certficates/Python_Coursera_Certificate.png';

import PaperPublishImg from './assets/Certficates/Paper_Publish_Certificate.png';


// Mock Certificate Preview Images - Replace these with your actual local image file imports or assets later
const microsoftAzureImg = "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80";
const googleCloudImg = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80";
const API_URL = import.meta.env.VITE_API_BASE_URL; // Use environment variable for API base URL
export default function CertificationsSection() {
  const BACKEND_URL = `${API_URL}/api/assets/file`;
  return (
    /* Layout Container:
      - pt-32 / pb-24 leaves perfect safety spacing below the navbar and above the fixed footer.
      - h-[calc(100vh-170px)] locks the container height to the window.
      - overflow-y-auto allows vertical scrolling when content exceeds the screen height.
    */
    <main className="w-full max-w-[90%] xl:max-w-[85%] mx-auto px-2 pt-32 pb-24 h-[calc(100vh-170px)] min-h-0 overflow-y-auto scrollbar-none flex flex-col gap-6">
      
      {/* SECTION: Hero Banner Title Area */}
      <div className="text-center mb-2 flex-shrink-0">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          My <span className="text-emerald-400">Certifications</span>
        </h1>
        <p className="text-gray-400 text-xs md:text-sm mt-1.5 max-w-xl mx-auto leading-relaxed">
          A collection of my professional certifications and achievements that validate my skills and commitment to continuous learning.
        </p>
      </div>

      {/* ================= CERTIFICATIONS LIST CONTAINER ================= */}
      {/* gap-5 ensures clean spacing between your massive cards */}
      <div className="space-y-5 flex-shrink-0">
        
        {/* CARD 1: Career Essentials in Software Development */}
        <div className="p-6 bg-[#060b13] border border-emerald-500/10 hover:border-emerald-500/30 rounded-2xl shadow-xl flex flex-col md:flex-row gap-6 items-center transition duration-300">
          
          {/* Left Metadata Details */}
          <div className="flex-grow w-full md:w-3/5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 flex items-center justify-center bg-purple-950/20 border border-purple-500/30 rounded-xl text-purple-400 text-lg flex-shrink-0">
                <i className="fa-solid fa-award"></i>
              </div>
              <h2 className="text-lg font-bold text-gray-100 tracking-tight">Career Essentials in Software Development by Microsoft and LinkedIn</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-sm font-medium">
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-user text-emerald-400 w-4"></i> <span className="text-gray-500">Issuer:</span>
                <span className="text-gray-200">LinkedIn Learning & Microsoft </span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-id-card text-emerald-400 w-4"></i> <span className="text-gray-500">Credential ID:</span>
                <span className="text-gray-200 font-mono">NA</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-calendar-check text-emerald-400 w-4"></i> <span className="text-gray-500">Issued Date:</span>
                <span className="text-gray-200">13 September 2024</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-calendar-xmark text-emerald-400 w-4"></i> <span className="text-gray-500">Expiration Date:</span>
                <span className="text-gray-200">NA</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 sm:col-span-2">
                <i className="fa-solid fa-link text-emerald-400 w-4"></i> <span className="text-gray-500">Credential URL:</span>
                <a href="#" className="text-emerald-400 hover:underline inline-flex items-center gap-1">
                  Verify Credential <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                </a>
              </div>
            </div>

            <p className="text-xs md:text-sm text-gray-400 border-t border-gray-800/80 pt-3 leading-relaxed">
              This certification validates my knowledge of software development fundamentals,
               programming concepts, and industry best practices for building modern applications.
            </p>
          </div>

          {/* Right Graphical View Panel */}
          <div className="w-full md:w-2/5 flex flex-col items-center gap-3 flex-shrink-0">
            <div className="w-full aspect-[1.414/1] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-md">
              <img src={softwareImg} alt="Software Development Certificate Preview" className="w-full h-full object-cover filter contrast-105" />
            </div>
            <a href={`${BACKEND_URL}/1?mode=inline`} target="_blank" rel="noopener noreferrer" className="w-full text-center py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs md:text-sm rounded-xl transition flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/10">
              View Certificate <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
            </a>
          </div>

        </div>

        

        {/* CARD 2: AI Internship Certificate */}
        <div className="p-6 bg-[#060b13] border border-emerald-500/10 hover:border-emerald-500/30 rounded-2xl shadow-xl flex flex-col md:flex-row gap-6 items-center transition duration-300">
          
          {/* Left Metadata Details */}
          <div className="flex-grow w-full md:w-3/5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 flex items-center justify-center bg-purple-950/20 border border-purple-500/30 rounded-xl text-purple-400 text-lg flex-shrink-0">
                <i className="fa-solid fa-award"></i>
              </div>
              <h2 className="text-lg font-bold text-gray-100 tracking-tight">Completion of AI Internship </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-sm font-medium">
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-user text-emerald-400 w-4"></i> <span className="text-gray-500">Issuer:</span>
                <span className="text-gray-200">SkillDzire and APSCHE</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-id-card text-emerald-400 w-4"></i> <span className="text-gray-500">Certificate ID:</span>
                <span className="text-gray-200 font-mono">SDAP-09666</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-calendar-check text-emerald-400 w-4"></i> <span className="text-gray-500">Issued Date:</span>
                <span className="text-gray-200">19 April 2024</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-calendar-xmark text-emerald-400 w-4"></i> <span className="text-gray-500">Expiration Date:</span>
                <span className="text-gray-200">NA</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 sm:col-span-2">
                <i className="fa-solid fa-link text-emerald-400 w-4"></i> <span className="text-gray-500">Credential URL:</span>
                <a href="#" className="text-emerald-400 hover:underline inline-flex items-center gap-1">
                  Verify Credential <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                </a>
              </div>
            </div>

            <p className="text-xs md:text-sm text-gray-400 border-t border-gray-800/80 pt-3 leading-relaxed">
              This internship strengthened my expertise in Artificial Intelligence, Machine Learning,
               and Computer Vision through hands-on development of real-world AI solutions.
            </p>
          </div>

          {/* Right Graphical View Panel */}
          <div className="w-full md:w-2/5 flex flex-col items-center gap-3 flex-shrink-0">
            <div className="w-full aspect-[1.414/1] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-md">
              <img src={AiInternImg} alt="AI Internship Certificate Preview" className="w-full h-full object-cover filter contrast-105" />
            </div>
            <a href={`${BACKEND_URL}/2?mode=inline`} target="_blank" rel="noopener noreferrer" className="w-full text-center py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs md:text-sm rounded-xl transition flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/10">
              View Certificate <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
            </a>
          </div>

        </div>

        {/* CARD 3: Android App Development Training */}
        <div className="p-6 bg-[#060b13] border border-emerald-500/10 hover:border-emerald-500/30 rounded-2xl shadow-xl flex flex-col md:flex-row gap-6 items-center transition duration-300">
          
          {/* Left Metadata Details */}
          <div className="flex-grow w-full md:w-3/5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 flex items-center justify-center bg-purple-950/20 border border-purple-500/30 rounded-xl text-purple-400 text-lg flex-shrink-0">
                <i className="fa-solid fa-award"></i>
              </div>
              <h2 className="text-lg font-bold text-gray-100 tracking-tight">Android App Development Training</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-sm font-medium">
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-user text-emerald-400 w-4"></i> <span className="text-gray-500">Issuer:</span>
                <span className="text-gray-200">Internshala Trainings</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-id-card text-emerald-400 w-4"></i> <span className="text-gray-500">Credential ID:</span>
                <span className="text-gray-200 font-mono">32A8139C-A8F9-C9A9-F284-F728038436A5</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-calendar-check text-emerald-400 w-4"></i> <span className="text-gray-500">Issued Date:</span>
                <span className="text-gray-200">19 August 2022</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-calendar-xmark text-emerald-400 w-4"></i> <span className="text-gray-500">Expiration Date:</span>
                <span className="text-gray-200">NA</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 sm:col-span-2">
                <i className="fa-solid fa-link text-emerald-400 w-4"></i> <span className="text-gray-500">Credential URL:</span>
                <a href="https://trainings.internshala.com/verify-certificate/?certificate_number=32A8139C-A8F9-C9A9-F284-F728038436A5" className="text-emerald-400 hover:underline inline-flex items-center gap-1">
                  Verify Credential <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                </a>
              </div>
            </div>

            <p className="text-xs md:text-sm text-gray-400 border-t border-gray-800/80 pt-3 leading-relaxed">
             This training strengthened my Android development skills through hands-on project development, 
             including building the Food Runner application using Kotlin and Android Studio.
            </p>
          </div>

          {/* Right Graphical View Panel */}
          <div className="w-full md:w-2/5 flex flex-col items-center gap-3 flex-shrink-0">
            <div className="w-full aspect-[1.414/1] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-md">
              <img src={AndroidDevImg} alt="Android App Development Training Preview" className="w-full h-full object-cover filter contrast-105" />
            </div>
            <a href={`${BACKEND_URL}/3?mode=inline`} target="_blank" rel="noopener noreferrer" className="w-full text-center py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs md:text-sm rounded-xl transition flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/10">
              View Certificate <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
            </a>
          </div>

        </div>

        {/* CARD 4: AWS Worksop */}
        <div className="p-6 bg-[#060b13] border border-emerald-500/10 hover:border-emerald-500/30 rounded-2xl shadow-xl flex flex-col md:flex-row gap-6 items-center transition duration-300">
          
          {/* Left Metadata Details */}
          <div className="flex-grow w-full md:w-3/5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 flex items-center justify-center bg-purple-950/20 border border-purple-500/30 rounded-xl text-purple-400 text-lg flex-shrink-0">
                <i className="fa-solid fa-award"></i>
              </div>
              <h2 className="text-lg font-bold text-gray-100 tracking-tight">AWS Workshop - Cloud Computing</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-sm font-medium">
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-user text-emerald-400 w-4"></i> <span className="text-gray-500">Issuer:</span>
                <span className="text-gray-200">APSSDC</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-id-card text-emerald-400 w-4"></i> <span className="text-gray-500">Certificate ID:</span>
                <span className="text-gray-200 font-mono">AWS/STP/22-23/908</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-calendar-check text-emerald-400 w-4"></i> <span className="text-gray-500">Issued Date:</span>
                <span className="text-gray-200">20 Febraury 2023</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-calendar-xmark text-emerald-400 w-4"></i> <span className="text-gray-500">Expiration Date:</span>
                <span className="text-gray-200">NA</span>
              </div>
             
              
            </div>

            <p className="text-xs md:text-sm text-gray-400 border-t border-gray-800/80 pt-3 leading-relaxed">
            This workshop enhanced my understanding of AWS cloud fundamentals,
             scalable architecture, and modern cloud computing practices.
            </p>
          </div>

          {/* Right Graphical View Panel */}
          <div className="w-full md:w-2/5 flex flex-col items-center gap-3 flex-shrink-0">
            <div className="w-full aspect-[1.414/1] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-md">
              <img src={AWSworkshopImg} alt="AWS Workshop Certificate Preview" className="w-full h-full object-cover filter contrast-105" />
            </div>
            <a href={`${BACKEND_URL}/4?mode=inline`} target="_blank" rel="noopener noreferrer" className="w-full text-center py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs md:text-sm rounded-xl transition flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/10">
              View Certificate <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
            </a>
          </div>

        </div>

         {/* CARD 5: Python for Data Science, AI */}
        <div className="p-6 bg-[#060b13] border border-emerald-500/10 hover:border-emerald-500/30 rounded-2xl shadow-xl flex flex-col md:flex-row gap-6 items-center transition duration-300">
          
          {/* Left Metadata Details */}
          <div className="flex-grow w-full md:w-3/5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 flex items-center justify-center bg-purple-950/20 border border-purple-500/30 rounded-xl text-purple-400 text-lg flex-shrink-0">
                <i className="fa-solid fa-award"></i>
              </div>
              <h2 className="text-lg font-bold text-gray-100 tracking-tight">Python for Data Science, AI & Development</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-sm font-medium">
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-user text-emerald-400 w-4"></i> <span className="text-gray-500">Issuer:</span>
                <span className="text-gray-200">Coursera-IBM</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-id-card text-emerald-400 w-4"></i> <span className="text-gray-500">Certificate ID:</span>
                <span className="text-gray-200 font-mono">NA</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-calendar-check text-emerald-400 w-4"></i> <span className="text-gray-500">Issued Date:</span>
                <span className="text-gray-200">30 September 2022</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-calendar-xmark text-emerald-400 w-4"></i> <span className="text-gray-500">Expiration Date:</span>
                <span className="text-gray-200">NA</span>
              </div>
               <div className="flex items-center gap-2 text-gray-400 sm:col-span-2">
                <i className="fa-solid fa-link text-emerald-400 w-4"></i> <span className="text-gray-500">Credential URL:</span>
                <a href="https://www.coursera.org/account/accomplishments/verify/VTD8U5ZCL7YL" className="text-emerald-400 hover:underline inline-flex items-center gap-1">
                  Verify Credential <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                </a>
              </div>
              
            </div>

            <p className="text-xs md:text-sm text-gray-400 border-t border-gray-800/80 pt-3 leading-relaxed">
           This certification strengthened my Python programming skills for Data Science,
            Artificial Intelligence, and real-world application development.
            </p>
          </div>

          {/* Right Graphical View Panel */}
          <div className="w-full md:w-2/5 flex flex-col items-center gap-3 flex-shrink-0">
            <div className="w-full aspect-[1.414/1] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-md">
              <img src={PythonDataScienceImg} alt="Python Data Science Certificate Preview" className="w-full h-full object-cover filter contrast-105" />
            </div>
            <a href={`${BACKEND_URL}/5?mode=inline`} target="_blank" rel="noopener noreferrer" className="w-full text-center py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs md:text-sm rounded-xl transition flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/10">
              View Certificate <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
            </a>
          </div>

        </div>

        {/* CARD 6: Logo detection paper publish for my project */}
        <div className="p-6 bg-[#060b13] border border-emerald-500/10 hover:border-emerald-500/30 rounded-2xl shadow-xl flex flex-col md:flex-row gap-6 items-center transition duration-300">
          
          {/* Left Metadata Details */}
          <div className="flex-grow w-full md:w-3/5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 flex items-center justify-center bg-purple-950/20 border border-purple-500/30 rounded-xl text-purple-400 text-lg flex-shrink-0">
                <i className="fa-solid fa-award"></i>
              </div>
              <h2 className="text-lg font-bold text-gray-100 tracking-tight">Paper Publish Certificate for "Product Correctness on Marketplace Through Logo Detection" Project</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-sm font-medium">
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-user text-emerald-400 w-4"></i> <span className="text-gray-500">Issuer:</span>
                <span className="text-gray-200">ICCIET-2K24</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-id-card text-emerald-400 w-4"></i> <span className="text-gray-500">Certificate ID:</span>
                <span className="text-gray-200 font-mono">NA</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-calendar-check text-emerald-400 w-4"></i> <span className="text-gray-500">Issued Date:</span>
                <span className="text-gray-200">6th April 2024</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fa-solid fa-calendar-xmark text-emerald-400 w-4"></i> <span className="text-gray-500">Expiration Date:</span>
                <span className="text-gray-200">NA</span>
              </div>
             
            </div>

            <p className="text-xs md:text-sm text-gray-400 border-t border-gray-800/80 pt-3 leading-relaxed">
               Presented my research paper on AI-powered logo recognition at an international conference,
               showcasing innovative computer vision solutions for product authenticity verification.
            </p>
          </div>

          {/* Right Graphical View Panel */}
          <div className="w-full md:w-2/5 flex flex-col items-center gap-3 flex-shrink-0">
            <div className="w-full aspect-[1.414/1] bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-md">
              <img src={PaperPublishImg} alt="Paper Publication Certificate Preview" className="w-full h-full object-cover filter contrast-105" />
            </div>
            <a href={`${BACKEND_URL}/6?mode=inline`} target="_blank" rel="noopener noreferrer" className="w-full text-center py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs md:text-sm rounded-xl transition flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/10">
              View Certificate <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
            </a>
          </div>

        </div>

      </div>

    </main>
  );
}
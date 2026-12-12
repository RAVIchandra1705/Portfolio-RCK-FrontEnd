import React from 'react';

export default function SkillsSection() {
  return (
    /* Layout Container:
       - Mobile (< 1024px): Natural scrollable height (h-auto), single column stack, clean mobile padding.
       - Desktop (>= 1024px): Preserves your exact 2x2 viewport-locked quadrant grid (lg:h-[calc(100vh-140px)] lg:overflow-hidden).
    */
    <main className="w-full max-w-7xl xl:max-w-[85%] mx-auto px-4 sm:px-6 lg:px-2 pt-24 md:pt-28 pb-12 lg:pb-24 h-auto lg:h-[calc(100vh-140px)] flex flex-col overflow-visible lg:overflow-hidden min-h-0">
      
      {/* Dynamic Header Titles */}
      <section className="text-center mb-6 lg:mb-4 flex-shrink-0">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          My <span className="text-emerald-400">Skills</span>
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm mt-1 max-w-xl mx-auto px-2">
          A comprehensive overview of my technical skills and tools that I use to build modern web applications and AI-powered solutions.
        </p>
      </section>

      {/* Main 2x2 Quadrant Framework Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-4 flex-grow min-h-0">
        
        {/* ================= 1. CARD: Full Stack Development ================= */}
        <div className="flex flex-col min-h-0 h-auto lg:h-full">
          <div className="inline-flex items-center gap-2 text-emerald-400 text-sm font-semibold pb-2 flex-shrink-0">
            <i className="fa-solid fa-code"></i> Full Stack Development
          </div>
          <div className="p-4 bg-[#060b13] border border-gray-800/80 rounded-2xl shadow-xl flex-grow flex flex-col justify-between gap-3 min-h-0 overflow-y-auto scrollbar-none">
            
            {/* Front-End Sub-row */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 bg-[#0b121f]/40 p-3 sm:p-2.5 rounded-xl border border-gray-800/40">
              <div className="w-full sm:w-20 py-1.5 sm:py-2 px-3 sm:px-0 flex sm:block items-center justify-center gap-2 text-center text-xs sm:text-sm font-bold text-emerald-400 border border-emerald-500/20 bg-emerald-500/5 rounded-lg flex-shrink-0">
                <i className="fa-solid fa-window-restore sm:block text-base sm:text-lg sm:mb-1"></i> Front-End
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 flex-grow text-xs sm:text-sm font-medium text-gray-400">
                <div className="flex items-center gap-1.5"><i className="fa-brands fa-html5 text-orange-500 text-base sm:text-lg"></i> HTML</div>
                <div className="flex items-center gap-1.5"><i className="fa-brands fa-css3-alt text-blue-500 text-base sm:text-lg"></i> CSS</div>
                <div className="flex items-center gap-1.5"><i className="fa-brands fa-js text-yellow-500 text-base sm:text-lg"></i> JavaScript</div>
                <div className="flex items-center gap-1.5"><i className="fa-brands fa-react text-cyan-400 text-base sm:text-lg animate-spin-slow"></i> React</div>
                <div className="flex items-center gap-1.5"><i className="fa-solid fa-wind text-sky-400 text-base sm:text-lg"></i> Tailwind CSS</div>
              </div>
              <div className="hidden xl:block w-32 border-l border-gray-800/80 pl-3 text-sm text-gray-500 leading-normal">
                Building responsive, interactive and user-friendly interfaces.
              </div>
            </div>

            {/* Back-End Sub-row */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 bg-[#0b121f]/40 p-3 sm:p-2.5 rounded-xl border border-gray-800/40">
              <div className="w-full sm:w-20 py-1.5 sm:py-2 px-3 sm:px-0 flex sm:block items-center justify-center gap-2 text-center text-xs sm:text-sm font-bold text-emerald-400 border border-emerald-500/20 bg-emerald-500/5 rounded-lg flex-shrink-0">
                <i className="fa-solid fa-server sm:block text-base sm:mb-1"></i> Back-End
              </div>
              <div className="flex flex-wrap items-center gap-4 sm:gap-5 flex-grow text-xs sm:text-sm font-medium text-gray-400">
                <div className="flex items-center gap-1.5"><i className="fa-brands fa-java text-orange-400 text-base sm:text-lg"></i> Java</div>
                <div className="flex items-center gap-1.5"><i className="fa-solid fa-leaf text-emerald-500 text-base sm:text-lg"></i> Spring Boot</div>
                <div className="flex items-center gap-1.5"><i className="fa-solid fa-database text-amber-600 text-base sm:text-lg"></i> Hibernate</div>
              </div>
              <div className="hidden xl:block w-32 border-l border-gray-800/80 pl-3 text-sm text-gray-500 leading-normal">
                Developing robust server-side applications and RESTful APIs.
              </div>
            </div>

            {/* Database Sub-row */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 bg-[#0b121f]/40 p-3 sm:p-2.5 rounded-xl border border-gray-800/40">
              <div className="w-full sm:w-20 py-1.5 sm:py-2 px-3 sm:px-0 flex sm:block items-center justify-center gap-2 text-center text-xs sm:text-sm font-bold text-emerald-400 border border-emerald-500/20 bg-emerald-500/5 rounded-lg flex-shrink-0">
                <i className="fa-solid fa-layer-group sm:block text-base sm:mb-1"></i> Database
              </div>
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 flex-grow text-xs sm:text-sm font-medium text-gray-400">
                <div className="flex items-center gap-1.5"><i className="fa-solid fa-database text-blue-400 text-base sm:text-lg"></i> MySQL</div>
                <div className="flex items-center gap-1.5"><i className="fa-solid fa-envira text-emerald-400 text-base sm:text-lg"></i> MongoDB</div>
              </div>
              <div className="hidden xl:block w-32 border-l border-gray-800/80 pl-3 text-sm text-gray-500 leading-normal">
                Working with relational and NoSQL databases efficiently.
              </div>
            </div>

          </div>
        </div>

        {/* ================= 2. CARD: AI & Machine Learning ================= */}
        <div className="flex flex-col min-h-0 h-auto lg:h-full">
          <div className="inline-flex items-center gap-2 text-emerald-400 text-sm font-semibold pb-2 flex-shrink-0">
            <i className="fa-solid fa-brain"></i> AI & Machine Learning
          </div>
          <div className="p-4 bg-[#060b13] border border-gray-800/80 rounded-2xl shadow-xl flex-grow flex flex-col sm:flex-row items-stretch sm:items-center gap-4 min-h-0 overflow-y-auto scrollbar-none">
            
            {/* Tech Icons Matrix */}
            <div className="grid grid-cols-3 gap-x-3 sm:gap-x-6 gap-y-3 flex-grow text-[11px] font-medium text-gray-400">
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-brands fa-python text-yellow-400 text-xl"></i> Python</div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-chart-line text-orange-400 text-xl"></i> Scikit-learn</div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-fire text-orange-600 text-xl"></i> TensorFlow</div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-circle-nodes text-red-500 text-xl"></i> PyTorch</div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-table text-blue-400 text-xl"></i> Pandas</div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-cubes text-sky-500 text-xl"></i> NumPy</div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-robot text-emerald-400 text-xl"></i> OpenAI API</div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-chart-pie text-indigo-400 text-xl"></i> Matplotlib</div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-wave-square text-teal-400 text-xl"></i> Seaborn</div>
            </div>

            {/* Sidebar Paragraph Column */}
            <div className="w-full sm:w-36 md:w-44 border-t sm:border-t-0 sm:border-l border-gray-800/80 pt-3 sm:pt-0 sm:pl-4 text-xs sm:text-sm text-gray-400 leading-relaxed flex-shrink-0">
              Building intelligent models, data analysis, and machine learning solutions.
            </div>

          </div>
        </div>

        {/* ================= 3. CARD: Frameworks, IDEs & Tools ================= */}
        <div className="flex flex-col min-h-0 h-auto lg:h-full">
          <div className="inline-flex items-center gap-2 text-emerald-400 text-sm font-semibold pb-2 flex-shrink-0">
            <i className="fa-solid fa-cubes-stacked"></i> Frameworks, IDEs & Tools
          </div>
          <div className="p-4 bg-[#060b13] border border-gray-800/80 rounded-2xl shadow-xl flex-grow flex flex-col sm:flex-row items-stretch sm:items-center gap-4 min-h-0 overflow-y-auto scrollbar-none">
            
            {/* Icons Wrap Matrix (3 cols on mobile -> 5 cols on tablet/desktop) */}
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 flex-grow text-[10px] sm:text-[9px] text-center font-medium text-gray-500">
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-terminal text-blue-500 text-xl"></i><span className="text-gray-400">VS Code</span></div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-square-terminal text-red-500 text-xl"></i><span className="text-gray-400">IntelliJ</span></div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-circle-dot text-indigo-500 text-xl"></i><span className="text-gray-400">Eclipse</span></div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-rocket text-orange-500 text-xl"></i><span className="text-gray-400">Postman</span></div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-brands fa-git-alt text-orange-600 text-xl"></i><span className="text-gray-400">Git</span></div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-brands fa-github text-white text-xl"></i><span className="text-gray-400">GitHub</span></div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-brands fa-docker text-cyan-500 text-xl"></i><span className="text-gray-400">Docker</span></div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-brands fa-figma text-purple-400 text-xl"></i><span className="text-gray-400">Figma</span></div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-shield-halved text-purple-500 text-xl"></i><span className="text-gray-400">ESLint</span></div>
              <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-wand-magic-sparkles text-yellow-200 text-xl"></i><span className="text-gray-400">Prettier</span></div>
            </div>

            {/* Sidebar Paragraph Column */}
            <div className="w-full sm:w-32 border-t sm:border-t-0 sm:border-l border-gray-800/80 pt-3 sm:pt-0 sm:pl-4 text-xs sm:text-sm text-gray-400 leading-relaxed flex-shrink-0">
              Tools and environments that enhance productivity and code quality.
            </div>

          </div>
        </div>

        {/* ================= 4. CARD: Other Skills ================= */}
        <div className="flex flex-col min-h-0 h-auto lg:h-full">
          <div className="inline-flex items-center gap-2 text-emerald-400 text-sm font-semibold pb-2 flex-shrink-0">
            <i className="fa-solid fa-bolt"></i> Other Skills
          </div>
          <div className="p-4 bg-[#060b13] border border-gray-800/80 rounded-2xl shadow-xl flex-grow flex flex-col sm:flex-row items-stretch sm:items-center gap-4 min-h-0 overflow-y-auto scrollbar-none">
            
            {/* Grid Content Blocks (2 cols on very small phones -> 3 cols on tablet/desktop) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-2 gap-y-4 flex-grow text-center text-xs sm:text-sm font-semibold text-gray-300">
              <div className="space-y-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-code-branch text-emerald-400 text-xl block"></i>DSA</div>
              <div className="space-y-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-lightbulb text-emerald-400 text-xl block"></i>Problem Solving</div>
              <div className="space-y-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-pen-nib text-emerald-400 text-xl block"></i>Technical Writing</div>
              <div className="space-y-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-cloud-arrow-up text-emerald-400 text-xl block"></i>Deployment</div>
              <div className="space-y-1 p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-link text-emerald-400 text-xl block"></i>REST APIs</div>
              <div className="flex flex-col items-center justify-center p-1.5 rounded-lg bg-[#0b121f]/30 sm:bg-transparent"><i className="fa-solid fa-users text-emerald-400 text-xl block mb-1"></i>Team Work</div>
            </div>

            {/* Sidebar Paragraph Column */}
            <div className="w-full sm:w-36 border-t sm:border-t-0 sm:border-l border-gray-800/80 pt-3 sm:pt-0 sm:pl-4 text-xs sm:text-sm text-gray-400 leading-relaxed flex-shrink-0">
              Additional skills that support problem solving, deployment and teamwork.
            </div>

          </div>
        </div>

      </section>
      
    </main>
  );
}
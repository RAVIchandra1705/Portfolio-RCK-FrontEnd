import React from 'react';

export default function AboutMe() {
  return (
    /* Layout Configuration:
      - pt-24 / pb-24 matches your fixed navbar and footer boundaries.
      - h-[calc(100vh-140px)] keeps the component strictly locked into the viewport space.
      - grid-cols-2 & grid-rows-2 splits the window into 4 equal quadrants.
      - gap-6 increases the spatial layout buffer to make it feel less cramped.
    */
    <main className="w-full max-w-[90%] xl:max-w-[85%] mx-auto px-2 pt-38 pb-24 grid grid-cols-2 grid-rows-2 gap-6 h-[calc(100vh-190px)] min-h-0 overflow-hidden">
      
      {/* 1. QUADRANT: Career Objective */}
      <div className="flex flex-col min-h-0 h-full">
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-emerald-950/30 border border-emerald-500/20 rounded-t-xl text-emerald-400 font-bold text-sm flex-shrink-0 w-max shadow-lg shadow-emerald-950/20">
          <i className="fa-solid fa-bullseye text-base text-emerald-400"></i> Career Objective

        </div>
        {/* <div className="p-6 bg-[#060b13] border border-gray-800/80 rounded-b-2xl rounded-r-2xl shadow-xl flex-grow overflow-y-auto scrollbar-none flex items-center">
          <p className="text-gray-300 text-base md:text-lg leading-relaxed">
            I aim to leverage my skills in <span className="text-emerald-400 font-semibold">Full Stack Development</span> and <span className="text-emerald-400 font-semibold">Artificial Intelligence</span> to build innovative, scalable, and user-centric solutions.
            I am an aspiring <span className="text-emerald-400 font-semibold">Full Stack Software Engineer</span> passionate about building high-quality, scalable, and intelligent applications.
             With hands-on experience in <span className="text-emerald-400 font-semibold">Java, Spring Boot, React, SQL, and AI-driven projects</span>, I strive to create technology that delivers real value to users.
              I am committed to continuous learning, writing clean code, and contributing to innovative teams that solve meaningful challenges through software.
          </p>
        </div> */}
        <div className="p-6 bg-[#060b13] border border-gray-800/80 rounded-b-2xl rounded-r-2xl shadow-xl flex-grow min-h-0 overflow-y-auto scrollbar-none">
          <p className=" w-full text-gray-300 text-base md:text-lg leading-relaxed">
            I aim to leverage my skills in{" "} <span className="text-emerald-400 font-semibold">Full Stack Development</span>{" "} and {" "} <span className="text-emerald-400 font-semibold">Artificial Intelligence{" "}</span> to build innovative, scalable, and user-centric solutions.
            I am an aspiring{" "} <span className="text-emerald-400 font-semibold">Full Stack Software Engineer</span>{" "} passionate about building high-quality, scalable, and intelligent applications.
             With hands-on experience in{" "} <span className="text-emerald-400 font-semibold">Java, Spring Boot, React, SQL, and AI-driven projects</span>, I strive to create technology that delivers real value to users.
              I am committed to continuous learning, writing clean code, and contributing to innovative teams that solve meaningful challenges through software.
          </p>
        </div> 




      </div>

      {/* 2. QUADRANT: Educational Background */}
      <div className="flex flex-col min-h-0 h-full">
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-emerald-950/30 border border-emerald-500/20 rounded-t-xl text-emerald-400 font-bold text-sm flex-shrink-0 w-max shadow-lg shadow-emerald-950/20">
          <i className="fa-solid fa-bullseye text-base text-emerald-400"></i> Educational Background
        </div>
        <div className="p-6 bg-[#060b13] border border-gray-800/80 rounded-b-2xl rounded-r-2xl shadow-xl flex-grow overflow-y-auto scrollbar-none relative">
          <div className="absolute left-11 top-8 bottom-8 w-[1px] bg-gray-800/60"></div>
          <div className="space-y-5 relative">
            
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center bg-[#4d7c0f]/20 border border-emerald-600 rounded-full text-emerald-400 z-10 text-base flex-shrink-0">
                <i className="fa-solid fa-graduation-cap"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-100 text-sm md:text-base">Master of Technology in Computer Science and Engineering <span className="text-gray-500 font-normal text-sm">(Discontinued)</span></h3>
                <p className="text-sm font-semibold text-emerald-400/90">Adikavi Nannaya University, Rajamahendravaram</p>
                <p className="text-xs md:text-sm text-emerald-400 font-medium"> October, 2025 – April, 2026</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center bg-[#4d7c0f]/20 border border-emerald-600 rounded-full text-emerald-400 z-10 text-base flex-shrink-0">
                <i className="fa-solid fa-desktop"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-100 text-sm md:text-base">Bachelor of Technology in Information Technology</h3>
                <p className="text-sm font-semibold text-emerald-400/90">Aditya Engineering College, Surampalem</p>
                <p className="text-xs md:text-sm text-emerald-400 font-medium">December, 2021 – May, 2024</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center bg-[#4d7c0f]/20 border border-emerald-600 rounded-full text-emerald-400 z-10 text-base flex-shrink-0">
                <i className="fa-solid fa-gears"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-100 text-sm md:text-base">Diploma in Mechanical Engineering</h3>
                <p className="text-sm font-semibold text-emerald-400/90">V S M College Of Engineering, Ramachandrapuram</p>
                <p className="text-xs md:text-sm text-emerald-400 font-medium">June, 2018 – October, 2021</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 3. QUADRANT: Experience */}
      <div className="flex flex-col min-h-0 h-full">
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-emerald-950/30 border border-emerald-500/20 rounded-t-xl text-emerald-400 font-bold text-sm flex-shrink-0 w-max shadow-lg shadow-emerald-950/20">
          <i className="fa-solid fa-bullseye text-base text-emerald-400"></i> Working/Training Experience
        </div>
        <div className="p-6 bg-[#060b13] border border-gray-800/80 rounded-b-2xl rounded-r-2xl shadow-xl flex-grow overflow-y-auto scrollbar-none relative">
          <div className="absolute left-11 top-8 bottom-8 w-[1px] bg-gray-800/60"></div>
          <div className="space-y-5 relative">
            
          
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center bg-[#4d7c0f]/20 border border-emerald-600 rounded-full text-emerald-400 z-10 text-base flex-shrink-0">
                <i className="fa-solid fa-briefcase"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-100 text-sm md:text-base">Freelancing</h3>
                <span className="text-xs font-bold text-gray-250 font-medium">Self Employed </span>
                <span className="text-xs text-emerald-500 font-bold tracking-wide flex-shrink-0 bg-emerald-500/5 px-2.5 py-0.5 rounded-md border border-emerald-500/10">Present</span>
              </div>
              
            </div>

            <div className="pt-2 border-t border-gray-800/60 text-xs sm:text-sm text-gray-400 space-y-1.5">
                
                <ul className="list-none space-y-1 pl-1">
                  <li className="flex items-start gap-2 fon">
                    <span className="text-emerald-400 font-semibold mt-1 text-[10px]">♦</span>
                    <span>Building responsive, scalable full-stack web applications using Java, Spring Boot, React, and modern web technologies</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-semibold mt-1 text-[10px]">♦</span>
                    <span>Designing modern user interfaces and front-end personal brand assets tailored to specific target audiences.</span>
                  </li>
                   <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-semibold mt-1 text-[10px]">♦</span>
                    <span>Collaborated with clients to deliver high-quality, AI-powered solutions tailored to their business requirements.</span>
                  </li>
                </ul>
              </div>

              <div className="flex items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center bg-[#4d7c0f]/20 border border-emerald-600 rounded-full text-emerald-400 z-10 text-base flex-shrink-0">
                <i className="fa-solid fa-laptop-code"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-100 text-sm md:text-base">Java Full Stack Development Trainee</h3>
                <span className="text-xs text-gray-250 font-medium">AccioJob, Hyderabad </span>
                <span className="text-xs text-emerald-500 font-bold tracking-wide flex-shrink-0 bg-emerald-500/5 px-2.5 py-0.5 rounded-md border border-emerald-500/10">January, 2025 – April, 2026</span>
              </div>
            </div>
             <div className="pt-2 border-t border-gray-800/60 text-xs sm:text-sm text-gray-400 space-y-1.5">
                
                <ul className="list-none space-y-1 pl-1">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1 text-[10px]">♦</span>
                    <span>Learned core Java, Object-Oriented Programming (OOP), and advanced Java concepts with hands-on coding.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1 text-[10px]">♦</span>
                    <span>Built full-stack web applications using Java, Spring Boot, React, REST APIs, and MySQL.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1 text-[10px]">♦</span>
                    <span>Developed secure and scalable backend services following industry best practices.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1 text-[10px]">♦</span>
                    <span>Strengthened problem-solving skills by practicing Data Structures and Algorithms (DSA) and solving coding challenges.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1 text-[10px]">♦</span>
                    <span>Implemented CRUD operations, authentication, and database integration in real-world projects.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1 text-[10px]">♦</span>
                    <span>Collaborated on project development using Git, GitHub, and Agile development workflows.</span>
                  </li>
                </ul>
              </div>


            <div className="flex items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center bg-[#4d7c0f]/20 border border-emerald-600 rounded-full text-emerald-400 z-10 text-base flex-shrink-0">
                <i className="fa-solid fa-users"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-100 text-sm md:text-base">Artificial Intelligence Intern</h3>
                <span className="text-xs text-gray-250 font-medium">SkillDzire, Bengaluru </span>
                 <span className="text-xs text-emerald-500 font-bold tracking-wide flex-shrink-0 bg-emerald-500/5 px-2.5 py-0.5 rounded-md border border-emerald-500/10">January, 2024 – April, 2024</span>
              </div>
            </div>
             <div className="pt-2 border-t border-gray-800/60 text-xs sm:text-sm text-gray-400 space-y-1.5">
                
                <ul className="list-none space-y-1 pl-1">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1 text-[10px]">♦</span>
                    <span>Learned the fundamentals of Artificial Intelligence, Machine Learning, and Deep Learning through hands-on projects.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1 text-[10px]">♦</span>
                    <span>Developed and trained AI models using Python, TensorFlow/Keras, and Google Colab for image classification tasks.</span>
                  </li>
                   <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1 text-[10px]">♦</span>
                    <span>Built a Traffic Sign Recognition System using Convolutional Neural Networks (CNN) to classify traffic signs with high accuracy.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1 text-[10px]">♦</span>
                    <span>Performed image preprocessing, model training, evaluation, and prediction using real-world traffic sign datasets.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1 text-[10px]">♦</span>
                    <span>Improved model performance through data augmentation, hyperparameter tuning, and validation techniques.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1 text-[10px]">♦</span>
                    <span>Gained practical experience in computer vision, dataset handling, and deploying AI solutions for real-world applications.</span>
                  </li>
    
                </ul>
              </div>

          </div>
        </div>
      </div>

      {/* 4. QUADRANT: Interests */}
      <div className="flex flex-col min-h-0 h-full">
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-emerald-950/30 border border-emerald-500/20 rounded-t-xl text-emerald-400 font-bold text-sm flex-shrink-0 w-max shadow-lg shadow-emerald-950/20">
          <i className="fa-solid fa-bullseye text-base text-emerald-400"></i> Interests
        </div>
        <div className="p-6 bg-[#060b13] border border-gray-800/80 rounded-b-2xl rounded-r-2xl shadow-xl flex-grow overflow-y-auto scrollbar-none flex items-center">
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 w-full">
            
            <div className="flex items-center gap-3 p-1.5 border-b border-gray-800/40">
              <i className="fa-solid fa-globe text-emerald-400 text-base"></i>
              <span className="text-sm md:text-base font-semibold text-gray-200">Web Development</span>
            </div>
            
            <div className="flex items-center gap-3 p-1.5 border-b border-gray-800/40">
              <i className="fa-solid fa-brain text-emerald-400 text-base"></i>
              <span className="text-sm md:text-base font-semibold text-gray-200">AI & ML</span>
            </div>
            
            <div className="flex items-center gap-3 p-1.5 border-b border-gray-800/40">
              <i className="fa-solid fa-code text-emerald-400 text-base"></i>
              <span className="text-sm md:text-base font-semibold text-gray-200">Vibe Coding</span>
            </div>
            
            <div className="flex items-center gap-3 p-1.5 border-b border-gray-800/40">
              <i className="fa-solid fa-lightbulb text-emerald-400 text-base"></i>
              <span className="text-sm md:text-base font-semibold text-gray-200">Problem Solving</span>
            </div>
            
            <div className="flex items-center gap-3 p-1.5">
              <i className="fa-solid fa-book-open text-emerald-400 text-base"></i>
              <span className="text-sm md:text-base font-semibold text-gray-200">Reading Books</span>
            </div>
            
            <div className="flex items-center gap-3 p-1.5">
              <i className="fa-solid fa-sack-dollar text-emerald-400 text-base"></i>
              <span className="text-sm md:text-base font-semibold text-gray-200">Trading and Investment</span>
            </div>

          </div>
        </div>
      </div>


      

    </main>
  );
}
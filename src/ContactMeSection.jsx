import React, { useState } from 'react';

export default function ContactMe() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const API_URL = import.meta.env.VITE_API_BASE_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback({ type: '', text: '' });

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: `${firstName.trim()} ${lastName.trim()}`,
          email: email.trim(),
          subject: 'Portfolio Inquiry',
          message: message.trim(),
        }),
      });

      if (response.ok) {
        setFeedback({
          type: 'success',
          text: 'Message sent successfully! I will get back to you soon.',
        });
        setFirstName('');
        setLastName('');
        setEmail('');
        setMessage('');
      } else {
        setFeedback({
          type: 'error',
          text: 'Failed to send message. Please try again.',
        });
      }
    } catch (error) {
      setFeedback({
        type: 'error',
        text: 'Unable to connect to server. Please check if backend is running.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="w-full max-w-7xl xl:max-w-[85%] mx-auto px-4 sm:px-6 lg:px-2 pt-24 md:pt-32 pb-12 lg:pb-24 h-auto lg:h-[calc(100vh-170px)] min-h-0 overflow-visible lg:overflow-y-auto scrollbar-none grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      
      {/* ================= LEFT COLUMN: QUOTE WHEEL GRAPHIC ================= */}
      <div className="lg:col-span-5 flex flex-col items-center justify-center text-center space-y-6 sm:space-y-8 lg:sticky lg:top-40">
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center rounded-full border border-emerald-500/10 bg-gradient-to-b from-emerald-500/5 to-transparent shadow-2xl">
          <div className="absolute inset-3 sm:inset-4 rounded-full border border-dashed border-emerald-500/20 animate-spin-slow"></div>
          
          <div className="p-6 sm:p-8 max-w-[88%] z-10 relative">
            <span className="text-emerald-400 text-4xl sm:text-5xl font-serif block mb-1 sm:mb-2 leading-none">“</span>
            <h2 className="text-base sm:text-xl md:text-2xl font-bold text-gray-100 tracking-tight leading-snug">
              The best way to predict the future is to <span className="text-emerald-400">create it.</span>
            </h2>
            <div className="w-12 sm:w-16 h-[2px] bg-emerald-500/40 mx-auto mt-3 sm:mt-4"></div>
          </div>

          <div className="absolute -top-2 left-1/4 w-9 h-9 sm:w-10 sm:h-10 bg-[#060b13] border border-gray-800 rounded-xl flex items-center justify-center text-emerald-400 shadow-md">
            <i className="fa-solid fa-code text-xs sm:text-sm"></i>
          </div>
          <div className="absolute top-1/4 -right-2 w-9 h-9 sm:w-10 sm:h-10 bg-[#060b13] border border-gray-800 rounded-xl flex items-center justify-center text-purple-400 shadow-md">
            <i className="fa-solid fa-brain text-xs sm:text-sm"></i>
          </div>
          <div className="absolute bottom-1/4 -left-2 w-9 h-9 sm:w-10 sm:h-10 bg-[#060b13] border border-gray-800 rounded-xl flex items-center justify-center text-blue-400 shadow-md">
            <i className="fa-solid fa-database text-xs sm:text-sm"></i>
          </div>
          <div className="absolute -bottom-2 right-1/4 w-9 h-9 sm:w-10 sm:h-10 bg-[#060b13] border border-gray-800 rounded-xl flex items-center justify-center text-yellow-500 shadow-md">
            <i className="fa-solid fa-bolt text-xs sm:text-sm"></i>
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-gray-300 font-medium text-sm sm:text-base">Let's connect and build something</p>
          <p className="text-emerald-400 font-bold text-sm sm:text-base tracking-wide">amazing together!</p>
        </div>
      </div>

      {/* ================= RIGHT COLUMN: INTERACTIVE FORM & GRID CARDS ================= */}
      <div className="lg:col-span-7 space-y-6 flex flex-col justify-center h-auto lg:h-full min-h-0">
        
        <form 
          onSubmit={handleSubmit} 
          className="w-full group p-5 sm:p-8 bg-[#060b13] border border-emerald-800/80 rounded-2xl sm:rounded-3xl shadow-xl space-y-4 sm:space-y-5 transition-all duration-500 hover:border-emerald-500/40 hover:shadow-[0_0_40px_rgba(16,185,129,0.12)]"
        >
          <div className="text-center space-y-1.5">
            <div className="inline-block px-6 sm:px-8 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl shadow-lg">
              <h1 className="text-base sm:text-lg font-black tracking-wider text-white uppercase">Contact Me</h1>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm max-w-md mx-auto">
              I'm always open to discussing new opportunities, collaborations, or just having a chat about tech.
            </p>
          </div>

          {/* Feedback Alert Banner */}
          {feedback.text && (
            <div
              className={`p-3 rounded-xl text-xs font-bold text-center border ${
                feedback.type === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  : 'bg-red-500/10 border-red-500/30 text-red-400'
              }`}
            >
              <i
                className={`fa-solid ${
                  feedback.type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'
                } mr-1.5`}
              ></i>
              {feedback.text}
            </div>
          )}

          {/* Input Row 1: First & Last Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-400">First Name</label>
              <div className="relative">
                <i className="fa-solid fa-user absolute left-3 top-3.5 text-gray-600 text-xs"></i>
                <input 
                  type="text" 
                  name="firstName" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Enter your first name" 
                  className="w-full box-border pl-9 pr-4 py-2.5 bg-[#0b111e]/60 border border-gray-800/80 focus:border-emerald-500/40 rounded-xl text-xs sm:text-sm text-gray-200 placeholder-gray-600 focus:outline-none transition duration-200"
                  required
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-400">Last Name</label>
              <div className="relative">
                <i className="fa-solid fa-user absolute left-3 top-3.5 text-gray-600 text-xs"></i>
                <input 
                  type="text" 
                  name="lastName" 
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Enter your last name" 
                  className="w-full box-border pl-9 pr-4 py-2.5 bg-[#0b111e]/60 border border-gray-800/80 focus:border-emerald-500/40 rounded-xl text-xs sm:text-sm text-gray-200 placeholder-gray-600 focus:outline-none transition duration-200"
                  required
                />
              </div>
            </div>
          </div>

          {/* Input Row 2: Email */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-400">Email</label>
            <div className="relative">
              <i className="fa-solid fa-envelope absolute left-3 top-3.5 text-gray-600 text-xs"></i>
              <input 
                type="email" 
                name="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address" 
                className="w-full box-border pl-9 pr-4 py-2.5 bg-[#0b111e]/60 border border-gray-800/80 focus:border-emerald-500/40 rounded-xl text-xs sm:text-sm text-gray-200 placeholder-gray-600 focus:outline-none transition duration-200"
                required
              />
            </div>
          </div>

          {/* Input Row 3: Message */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-400">Ask me anything or Share your thoughts</label>
            <div className="relative">
              <i className="fa-solid fa-pen absolute left-3 top-3.5 text-gray-600 text-xs"></i>
              <textarea 
                name="message" 
                rows="3"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message here..." 
                className="w-full box-border pl-9 pr-4 py-2.5 bg-[#0b111e]/60 border border-gray-800/80 focus:border-emerald-500/40 rounded-xl text-xs sm:text-sm text-gray-200 placeholder-gray-600 focus:outline-none transition duration-200 resize-none"
                required
              ></textarea>
            </div>
          </div>

          {/* Action Submit Button */}
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full sm:w-max mx-auto flex items-center justify-center gap-2 px-6 py-2.5 sm:py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-xs sm:text-sm rounded-xl transition duration-200 shadow-lg shadow-emerald-600/10"
          >
            <i className="fa-solid fa-paper-plane text-xs"></i>
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>

        {/* Bottom Social Context Info Grid Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <a 
            href="mailto:ravichandrakarella@gmail.com?subject=Portfolio%20Inquiry%20-%20Let%27s%20Connect"
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 bg-[#060b13] border border-gray-800/60 hover:border-emerald-500/40 rounded-xl shadow-md flex flex-col items-center justify-center gap-1 min-w-0 transition"
          >
            <i className="fa-solid fa-envelope text-lg text-emerald-400"></i>
            <h4 className="text-[11px] font-bold text-gray-300">Email</h4>
            <p className="text-[9px] text-gray-500 font-medium truncate w-full">ravichandrakarella@gmail.com</p>
          </a>

          <a 
            href="https://www.linkedin.com/in/ravichandra-karella-60a11323a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 bg-[#060b13] border border-gray-800/60 hover:border-blue-500/40 rounded-xl shadow-md flex flex-col items-center justify-center gap-1 min-w-0 transition"
          >
            <i className="fa-brands fa-linkedin text-lg text-blue-400"></i>
            <h4 className="text-[11px] font-bold text-gray-300">LinkedIn</h4>
            <p className="text-[9px] text-gray-500 font-medium truncate w-full">linkedin.com/in/ravichandra-karella</p>
          </a>

          <a 
            href="https://github.com/RAVIchandra1705"
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 bg-[#060b13] border border-gray-800/60 hover:border-purple-500/40 rounded-xl shadow-md flex flex-col items-center justify-center gap-1 min-w-0 transition"
          >
            <i className="fa-brands fa-github text-lg text-purple-400"></i>
            <h4 className="text-[11px] font-bold text-gray-300">GitHub</h4>
            <p className="text-[9px] text-gray-500 font-medium truncate w-full">github.com/RAVIchandra1705</p>
          </a>

          <div className="p-3 bg-[#060b13] border border-gray-800/60 rounded-xl shadow-md flex flex-col items-center justify-center gap-1 min-w-0">
            <i className="fa-solid fa-location-dot text-lg text-yellow-500"></i>
            <h4 className="text-[11px] font-bold text-gray-300">Location</h4>
            <p className="text-[9px] text-gray-500 font-medium truncate w-full">Kakinada, India</p>
          </div>
        </div>

      </div>

    </main>
  );
}
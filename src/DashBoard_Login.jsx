import React, { useState } from 'react';

export default function AdminDashboardPage({ setActivePage }) {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');


 const API_URL = import.meta.env.VITE_API_BASE_URL; 
 const handleLogin = async (e) => {
  e.preventDefault();
  setError('');

  try {
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: userId, password }), // match your state variable names
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem('rck_admin_token', data.token); // Store JWT token
      setActivePage('admin_dashboard');                    // Navigate to Dashboard
    } else {
      const msg = await response.text();
      setError(`Login Failed (${response.status}): ${msg}`);
    }
  } catch (err) {
    setError(`Network/CORS Error: ${err.message}`);
  }
};

  return (
    /* Layout Container:
       - pt-36 balances spacing under your fixed global header system.
       - h-[calc(100vh-170px)] locks matching dimension frames cleanly.
    */
    <main className="w-full max-w-[90%] xl:max-w-[85%] mx-auto px-2 pt-36 pb-24  scrollbar-none grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      
      {/* ================= LEFT COLUMN: AUTHORIZATION INFO SHIELD PANEL ================= */}
      <div className="lg:col-span-5 bg-[#060b13] border border-gray-800/60 rounded-2xl p-8 flex flex-col items-center justify-center text-center h-full space-y-8 shadow-xl">
        
        {/* Glowing Shield Ring Matrix */}
        <div className="relative w-44 h-44 flex items-center justify-center rounded-full border border-emerald-500/10 bg-gradient-to-b from-emerald-500/5 to-transparent shadow-inner">
          {/* Decorative Dotted Orbits */}
          <div className="absolute inset-2 rounded-full border border-dashed border-emerald-500/20 animate-spin-slow"></div>
          
          {/* Main Glowing Shield Container */}
          <div className="w-24 h-24 bg-[#0a111d] border border-emerald-500/30 rounded-2xl flex items-center justify-center text-emerald-400 text-4xl shadow-[0_0_25px_rgba(16,185,129,0.15)]">
            <i className="fa-solid fa-shield-halved"></i>
          </div>

          {/* Micro Geometric Radar Dots around the frame */}
          <span className="absolute top-4 left-6 text-emerald-500/40 text-xs">+</span>
          <span className="absolute bottom-6 right-8 text-emerald-500/40 text-xs">+</span>
          <span className="absolute top-10 right-6 w-2 h-2 rounded-full border border-emerald-500/30"></span>
          <span className="absolute bottom-10 left-8 w-1.5 h-1.5 rounded-full border border-emerald-500/20"></span>
        </div>

        {/* Dynamic Daily Quotation Container Box */}
        <div className="relative max-w-[90%] px-4 py-2">
          <span className="text-emerald-400 text-5xl font-serif block mb-1 leading-none">“</span>
          <p className="text-gray-300 text-sm md:text-base font-semibold tracking-wide leading-relaxed">
           Every great application begins with a simple idea, refined through  {' '}
            <span className="text-emerald-400 font-bold">logic</span>,{' '}
            <span className="text-emerald-400 font-bold"> creativity</span>,{' '}
            and <span className="text-emerald-400 font-bold"> continuous learning</span>
          </p>
          <span className="text-emerald-400 text-5xl font-serif block mt-2 leading-none">”</span>
        </div>

        {/* Secure Workspace User Badge Context Indicator */}
        <div className="w-full flex items-center gap-4 bg-[#0b111e]/60 border border-gray-800/80 p-4 rounded-xl text-left">
          <div className="w-12 h-12 rounded-xl border border-emerald-500/20 bg-emerald-500/5 flex items-center justify-center text-emerald-400 text-xl flex-shrink-0">
            <i className="fa-regular fa-user"></i>
          </div>
          <div className="space-y-0.5">
            <h4 className="text-xs font-bold text-gray-200">Secure Area Boundary</h4>
            <p className="text-[11px] text-gray-500 font-medium">Authorized staff clearance only. Please login to proceed.</p>
          </div>
        </div>

      </div>

      {/* ================= RIGHT COLUMN: INTERACTIVE LOGIN INTERFACE PANEL ================= */}
      <div className="lg:col-span-7 bg-[#060b13] border border-gray-800/60 hover:border-emerald-500/40 rounded-2xl p-8 flex flex-col justify-center h-full space-y-6 shadow-xl transition-colors duration-300 relative overflow-hidden">
        
        {/* Top Centered Status Header Header */}
        <div className="text-center space-y-3">
          <div className="inline-block px-8 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl shadow-lg">
            <h1 className="text-lg font-black tracking-wider text-white uppercase">Admin Login</h1>
          </div>
          
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-purple-400">
            <i className="fa-solid fa-fingerprint text-sm"></i>
            <span>Authorized access only</span>
          </div>
          <p className="text-gray-400 text-xs sm:text-sm">Please login to access the admin dashboard.</p>
        </div>


      {/* Error Alert Banner */}
        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs font-bold text-center">
            <i className="fa-solid fa-circle-exclamation mr-1.5"></i>
            {error}
          </div>
        )}
        {/* Credentials Form Interface */}

        <form onSubmit={handleLogin} className="space-y-4">
          
          {/* User ID Field Box */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-400 tracking-wide block">User ID</label>
            <div className="relative">
              <i className="fa-solid fa-user absolute left-3.5 top-4 text-blue-400 text-sm"></i>
              <input 
                type="text" 
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="Enter your user ID" 
                className="w-full pl-10 pr-4 py-3.5 bg-[#0b111e]/60 border border-gray-800 focus:border-emerald-500/40 rounded-xl text-sm text-gray-200 placeholder-gray-600 focus:outline-none transition duration-200"
                required
              />
            </div>
          </div>

          {/* Password Field Box */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-400 tracking-wide block">Password</label>
            <div className="relative">
              <i className="fa-solid fa-lock absolute left-3.5 top-4 text-emerald-400 text-sm"></i>
              <input 
                type={showPassword ? "text" : "password"} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password" 
                className="w-full pl-10 pr-10 py-3.5 bg-[#0b111e]/60 border border-gray-800 focus:border-emerald-500/40 rounded-xl text-sm text-gray-200 placeholder-gray-600 focus:outline-none transition duration-200"
                required
              />
              {/* Eye Toggle Visibility Icon Trigger */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-4 text-gray-500 hover:text-gray-300 transition"
              >
                <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'} text-sm`}></i>
              </button>
            </div>
          </div>

          {/* Form Options Row: Remember Me & Forgot Link */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 text-gray-400 cursor-pointer select-none font-medium">
              <input 
                type="checkbox" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-gray-800 bg-[#0b111e] text-emerald-500 focus:ring-0 focus:ring-offset-0 transition accent-emerald-500"
              />
              Remember me
            </label>
            <button 
              type="button" 
              className="text-purple-400 font-bold hover:text-purple-300 transition"
              onClick={() => document.getElementById('forgot-notice-box').scrollIntoView({ behavior: 'smooth' })}
            >
              Forgot Password?
            </button>
          </div>

          {/* Execution Submit Button */}
          <button 
            type="submit" 
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black text-sm rounded-xl transition duration-300 shadow-xl shadow-emerald-950/20 active:scale-[0.99]"
          >
            <i className="fa-solid fa-right-to-bracket text-xs"></i> Login
          </button>
        </form>

        {/* OR Spacer Divider Split Line */}
        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-gray-800/80"></div>
          <span className="flex-shrink mx-4 text-gray-600 text-[10px] font-bold tracking-widest uppercase">OR</span>
          <div className="flex-grow border-t border-gray-800/80"></div>
        </div>

        {/* Bottom Lock Info Context Alert Card Panel */}
        <div id="forgot-notice-box" className="p-4 bg-[#0b111e]/40 border border-gray-800/60 rounded-xl flex items-start gap-3 shadow-md scroll-mt-6">
          <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 flex-shrink-0 text-sm mt-0.5">
            <i className="fa-solid fa-circle-info"></i>
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-purple-400">Forgot Password?</h4>
            <p className="text-[11px] text-gray-500 font-medium leading-relaxed">
              For security reasons, password reset is not available online. Please contact the{' '}
              <span className="text-emerald-400 font-semibold">administrator</span> to receive your dynamic new credentials profile assignment.
            </p>
          </div>
        </div>

      </div>

    </main>
  );
}
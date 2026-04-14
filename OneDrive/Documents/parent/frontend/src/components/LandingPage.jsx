import React from 'react';
import { Sparkles, BrainCircuit, Target, BellRing, ChevronRight, LayoutGrid, ShieldCheck, Zap } from 'lucide-react';

export function LandingPage({ onStart }) {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-600">
      
      {/* Premium Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-2xl border-b border-slate-200/60 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-200">
              <Sparkles size={20} className="text-white" />
            </div>
            <span className="text-xl font-black text-slate-800 tracking-tighter">EduInsight <span className="text-indigo-600 underline decoration-indigo-200 decoration-wavy">AI</span></span>
          </div>
          <button 
            onClick={onStart}
            className="bg-[#0f172a] hover:bg-slate-800 text-white px-6 py-2.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-slate-900/10 active:scale-95 flex items-center gap-2"
          >
            Launch Platform <ChevronRight size={16} />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-400/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-400/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-full mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
            <Zap size={14} className="text-indigo-600" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-700">Next-Gen Academic Intelligence</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tighter mb-8 max-w-4xl mx-auto leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-1000">
            AI-Powered Student-Parent <br className="hidden md:block" /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600">Engagement Platform</span>
          </h1>
          
          <p className="text-lg md:text-xl font-bold text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000">
            Bridging the gap between academic performance and parental guidance with real-time AI insights, predictive analytics, and automated action plans.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <button 
              onClick={onStart}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-5 rounded-3xl font-black text-sm uppercase tracking-widest transition-all shadow-2xl shadow-indigo-600/30 hover:-translate-y-1 active:scale-95 flex items-center gap-3"
            >
              Get Started <ChevronRight size={20} />
            </button>
            <button className="bg-white border border-slate-200 text-slate-600 px-10 py-5 rounded-3xl font-black text-sm uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95">
              View Case Study
            </button>
          </div>

          <div className="mt-24 relative max-w-5xl mx-auto animate-in fade-in zoom-in-95 duration-1000">
             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-50 z-10"></div>
             <div className="bg-white p-4 rounded-[3rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] border border-slate-200 overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bbbda5366a7a?w=1200" 
                  alt="Dashboard Preview" 
                  className="w-full rounded-[2.2rem] h-[400px] object-cover object-top opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                />
             </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-xs font-black text-indigo-600 uppercase tracking-[0.3em] mb-4">Core Capabilities</h2>
            <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter">Tools built for the future of education.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "AI Insights", desc: "Advanced neural networks analyze academic trends and predict potential bottlenecks.", icon: BrainCircuit, color: "indigo" },
              { title: "Performance Tracking", desc: "Real-time visualization of SGPA, CGPA, and subject-wise progression metrics.", icon: Target, color: "blue" },
              { title: "Smart Alerts", desc: "Automated urgency-based notifications for attendance dips or exam schedules.", icon: BellRing, color: "rose" },
              { title: "Action Plans", desc: "Dynamic 7-day remediation schedules generated based on individual student data.", icon: ShieldCheck, color: "emerald" },
            ].map((feat, i) => (
              <div key={i} className="group bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-indigo-100 hover:border-indigo-100 transition-all duration-500">
                 <div className={`w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-${feat.color}-600 shadow-sm border border-slate-100 mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform`}>
                    <feat.icon size={28} />
                 </div>
                 <h4 className="text-lg font-black text-slate-800 mb-3 tracking-tight">{feat.title}</h4>
                 <p className="text-sm font-bold text-slate-500 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Shoutout */}
      <footer className="py-20 bg-slate-50 text-center px-6">
        <div className="max-w-7xl mx-auto border-t border-slate-200 pt-20">
           <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 mb-8">Integrated with Geeta University Digital Hub</p>
           <div className="flex flex-wrap justify-center items-center gap-12 opacity-30 grayscale contrast-125">
              <span className="text-2xl font-black italic tracking-tighter">AcademicCloud</span>
              <span className="text-2xl font-black italic tracking-tighter">EduPulse</span>
              <span className="text-2xl font-black italic tracking-tighter">NPTEL+</span>
              <span className="text-2xl font-black italic tracking-tighter">GU.Secure</span>
           </div>
           <div className="mt-20">
              <p className="text-xs font-bold text-slate-400">© 2026 EduInsight AI Engine. All rights reserved.</p>
           </div>
        </div>
      </footer>
    </div>
  );
}

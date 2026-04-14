import React from 'react';
import { Users, GraduationCap, ChevronRight, Shield, Sparkles } from 'lucide-react';

export function RoleSelection({ onSelectRole }) {
  return (
    <div className="min-h-screen flex items-center justify-center mesh-bg relative overflow-hidden font-sans p-6">
      
      {/* Floating Orbs */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-indigo-400/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-emerald-400/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="w-full max-w-4xl text-center z-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
        
        <div className="inline-flex items-center gap-2 mb-6 bg-white/60 backdrop-blur-xl px-5 py-2 rounded-full border border-white/80 shadow-sm">
           <Shield size={14} className="text-indigo-500" />
           <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Secure Identity Selection</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-black text-gray-800 tracking-tighter mb-3">Who is signing in?</h1>
        <p className="text-gray-500 font-semibold mb-14 max-w-xl mx-auto text-lg">Select your portal role to access customized insights and tools.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl mx-auto">
          
          
          <button 
            onClick={() => onSelectRole('parent')}
            className="group relative bg-white border-2 border-slate-100 p-8 rounded-[2.5rem] shadow-xl hover:shadow-2xl hover:border-indigo-100 transition-all duration-500 hover:-translate-y-2 text-left flex flex-col justify-between min-h-[300px] overflow-hidden"
          >
             <div className="absolute -right-12 -top-12 text-slate-100/50 rotate-12 transition-transform duration-700 group-hover:rotate-[30deg] group-hover:scale-110 pointer-events-none">
               <Users size={200} />
             </div>
             
             <div className="relative z-10">
               <div className="p-4 bg-indigo-600 text-white rounded-2xl inline-flex mb-8 shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform duration-500">
                 <Users size={28} />
               </div>
               <h2 className="text-2xl font-black text-slate-900 mb-2 tracking-tight group-hover:text-indigo-600 transition-colors duration-300">Parent Portal</h2>
               <p className="text-slate-500 text-sm font-bold leading-relaxed">AI insights, attendance tracking, and growth predictions.</p>
             </div>
             
             <div className="relative z-10 mt-6 flex justify-end">
               <div className="p-3 bg-slate-50 text-slate-400 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                  <ChevronRight size={20} />
               </div>
             </div>
          </button>

          <button 
            onClick={() => onSelectRole('student')}
            className="group relative bg-white border-2 border-slate-100 p-8 rounded-[2.5rem] shadow-xl hover:shadow-2xl hover:border-emerald-100 transition-all duration-500 hover:-translate-y-2 text-left flex flex-col justify-between min-h-[300px] overflow-hidden"
          >
             <div className="absolute -right-12 -top-12 text-emerald-100/50 rotate-12 transition-transform duration-700 group-hover:rotate-[30deg] group-hover:scale-110 pointer-events-none">
               <GraduationCap size={200} />
             </div>
             
             <div className="relative z-10">
               <div className="p-4 bg-emerald-600 text-white rounded-2xl inline-flex mb-8 shadow-lg shadow-emerald-200 group-hover:scale-110 transition-transform duration-500">
                 <GraduationCap size={28} />
               </div>
               <h2 className="text-2xl font-black text-slate-900 mb-2 tracking-tight group-hover:text-emerald-700 transition-colors duration-300">Student Portal</h2>
               <p className="text-slate-500 text-sm font-bold leading-relaxed">Timetables, study recommendations, and mark monitoring.</p>
             </div>
             
             <div className="relative z-10 mt-6 flex justify-end">
               <div className="p-3 bg-slate-50 text-slate-400 rounded-2xl group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                  <ChevronRight size={20} />
               </div>
             </div>
          </button>

        </div>

        <p className="mt-12 text-xs font-bold text-gray-400 pulse-tagline flex items-center justify-center gap-2">
           <Sparkles size={12} /> Powered by EduInsight AI Engine
        </p>
      </div>
    </div>
  );
}

import React from 'react';
import { 
  LayoutDashboard, MessageSquare, ListPlus, CreditCard, BookOpen, 
  Calendar, HelpCircle, FileText, 
  Bookmark, Library, BookMarked, Award, User, Fingerprint, Contact 
} from 'lucide-react';

export function StudentSidebar({ activeTab, setActiveTab, t }) {
  const navItems = [
    { id: 'dashboard', label: t?.dashboard || 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'sem_registration', label: t?.sem_registration || 'Semester Registration', icon: <ListPlus size={18} /> },
    { id: 'fees', label: t?.fees || 'Fees', icon: <CreditCard size={18} /> },
    { id: 'courses', label: t?.courses || 'Courses', icon: <BookOpen size={18} /> },
    { id: 'timetable', label: t?.timetable || 'Time Table', icon: <Calendar size={18} /> },
    { id: 'quiz', label: t?.quiz || 'Quiz', icon: <HelpCircle size={18} /> },
    { id: 'exam_forms', label: t?.exam_forms || 'Exam Forms & Documents', icon: <FileText size={18} /> },
    { id: 'library_books', label: t?.library_books || 'Library Books', icon: <Library size={18} /> },
    { id: 'library_issued', label: t?.library_issued || 'Library Issued Books', icon: <BookMarked size={18} /> },
    { id: 'marksheet', label: t?.marksheet_view || 'View Your Marksheet', icon: <Award size={18} /> },
  ];

  return (
    <div className="no-print w-full md:w-[280px] bg-[#0f172a] text-slate-400 border-r border-white/5 flex flex-col p-4 shadow-2xl z-20 shrink-0 h-auto md:h-screen md:sticky md:top-0">
      
      {/* Unique Premium Profile Card */}
      <div className="mb-8 p-6 bg-gradient-to-br from-indigo-600/20 via-slate-900 to-blue-900/20 border border-white/10 rounded-[2rem] relative overflow-hidden group shadow-lg">
         <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all"></div>
         
         <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
               <div className="p-2 bg-indigo-500/20 rounded-xl text-indigo-400">
                  <User size={20} />
               </div>
               <div>
                  <h2 className="text-white font-black text-base tracking-tight leading-tight">{t?.profile || "My Profile"}</h2>
                  <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 opacity-80">Cycle 2023-24</p>
               </div>
            </div>
            
            <div className="space-y-1">
               <p className="text-sm font-black text-white tracking-wide">Priyanka Gouri</p>
               <p className="text-[10px] font-bold text-slate-500 leading-tight uppercase tracking-wider mb-4">B.Tech CSE</p>
            </div>
            
            <div className="grid grid-cols-1 gap-2 mt-4 pt-4 border-t border-white/5">
               <div className="flex items-center justify-between group/id">
                  <div className="flex items-center gap-2">
                     <Contact size={12} className="text-slate-500 group-hover/id:text-indigo-400 transition-colors" />
                     <span className="text-[9px] uppercase font-black text-slate-500 tracking-widest">{t?.roll || "Roll"}</span>
                  </div>
                  <span className="text-[10px] font-black text-indigo-100 bg-white/5 px-2 py-0.5 rounded-md">2301301084</span>
               </div>
               <div className="flex items-center justify-between group/id">
                  <div className="flex items-center gap-2">
                     <Fingerprint size={12} className="text-slate-500 group-hover/id:text-emerald-400 transition-colors" />
                     <span className="text-[9px] uppercase font-black text-slate-500 tracking-widest">{t?.enroll || "Enroll"}</span>
                  </div>
                  <span className="text-[10px] font-black text-emerald-100 bg-white/5 px-2 py-0.5 rounded-md">23BCNN056</span>
               </div>
            </div>
         </div>
      </div>
      
      <nav className="flex flex-row md:flex-col gap-1.5 overflow-x-auto pb-4 md:pb-0 w-full hide-scrollbar flex-1 pr-1">
        {navItems.map(item => (
          <button 
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all duration-300 group ${
              activeTab === item.id 
                ? "bg-indigo-600 text-white shadow-xl shadow-indigo-900/20 border border-white/10" 
                : "hover:bg-white/5 hover:text-white text-slate-500"
            }`}
          >
            <span className={`transition-transform duration-300 group-hover:scale-110 ${activeTab === item.id ? 'text-white' : 'text-slate-600 group-hover:text-indigo-400'}`}>
               {item.icon}
            </span>
            <span className="text-xs tracking-wide truncate">{item.label}</span>
          </button>
        ))}
      </nav>
      
    </div>
  );
}

import React, { useMemo, useState } from 'react';
import { Card } from './Card';
import { StudentSidebar } from './StudentSidebar';
import { Timetable } from './Timetable';
import { Fees } from './Fees';
import { Marksheet } from './Marksheet';
import { CoursesList } from './CoursesList';
import { 
  SemesterRegistration, Quiz, 
  ExamForms, LibraryBooks, LibraryIssuedBooks, MentorMentee,
  AttendanceOverview, CampusEvents
} from './StudentModules';

import { 
  Globe, Repeat, Calendar as CalendarIcon, Target, 
  BookOpen, Ticket, Award, Users, ChevronRight, CheckCircle2, Sparkles, Zap, BellRing, LayoutGrid, Quote, Fingerprint, Contact, ChevronLeft, LogOut
} from 'lucide-react';
import { translations } from '../i18n';

const QUOTES = [
  { text: "Education is the most powerful weapon which you can use to change the world.", author: "Nelson Mandela" },
  { text: "The beautiful thing about learning is that nobody can take it away from you.", author: "B.B. King" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "The expert in anything was once a beginner.", author: "Helen Hayes" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "An investment in knowledge pays the best interest.", author: "Benjamin Franklin" },
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
}

function getSemesterProgress() {
  const month = new Date().getMonth();
  const progress = Math.min(100, Math.round(((month) / 5) * 100));
  return progress;
}

// --- Specialized Monthly Calendar Component ---
const MonthlyCalendar = () => {
  const [viewDate, setViewDate] = useState(new Date(2026, 3, 1)); // April 2026

  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const currentMonth = viewDate.getMonth();
  const currentYear = viewDate.getFullYear();

  // Calendar Calculation Logic
  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const startingDay = getFirstDayOfMonth(currentYear, currentMonth);
  
  const calendarCells = [
    ...Array(startingDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1)
  ];

  const handlePrev = () => setViewDate(new Date(currentYear, currentMonth - 1, 1));
  const handleNext = () => setViewDate(new Date(currentYear, currentMonth + 1, 1));

  // Hardcoded events for April 2026 for demonstration
  const events = (currentMonth === 3 && currentYear === 2026) ? {
    7: { title: "ICE Assessment 3", color: "emerald" },
    13: { title: "Pharmacy Conference", color: "rose" },
    21: { title: "Sessional Exams", color: "amber" },
    28: { title: "Lab Quiz Session", color: "blue" },
    30: { title: "MSE Exam Period", color: "indigo" }
  } : {};

  return (
    <Card className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden h-full flex flex-col">
       <div className="p-8 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <div>
             <h2 className="text-xl font-black text-slate-800 leading-tight">{monthNames[currentMonth]} {currentYear}</h2>
             <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Academic Schedule Overview</p>
          </div>
          <div className="flex bg-white rounded-xl border border-slate-200 p-1">
             <button 
               onClick={handlePrev}
               className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors"
             >
                <ChevronLeft size={16} />
             </button>
             <button 
               onClick={handleNext}
               className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors"
             >
                <ChevronRight size={16} />
             </button>
          </div>
       </div>
       
       <div className="p-8 flex-1">
          <div className="grid grid-cols-7 gap-1 mb-4">
             {days.map(d => (
                <div key={d} className="text-center text-[10px] font-black text-slate-400 py-2">{d}</div>
             ))}
          </div>
          
          <div className="grid grid-cols-7 gap-2">
             {calendarCells.map((day, idx) => {
                const event = day ? events[day] : null;
                return (
                   <div 
                      key={idx} 
                      className={`min-h-[80px] p-2 rounded-2xl border transition-all cursor-default flex flex-col items-center group relative ${
                         !day ? 'border-transparent' : 
                         event ? `bg-${event.color}-50 border-${event.color}-100` : 'bg-white border-slate-50 hover:border-indigo-100'
                      }`}
                   >
                      {day && (
                         <>
                            <span className={`text-xs font-black ${
                               event ? `text-${event.color}-600` : 'text-slate-400 group-hover:text-indigo-600'
                            }`}>{day}</span>
                            
                            {event && (
                               <div className="mt-2 text-center">
                                  <div className={`w-1.5 h-1.5 rounded-full bg-${event.color}-500 mx-auto mb-1 animate-pulse`}></div>
                                  <p className={`text-[8px] font-black uppercase leading-tight text-${event.color}-700/80 px-1`}>
                                     {event.title}
                                  </p>
                                </div>
                            )}
                         </>
                      )}
                   </div>
                );
             })}
          </div>
       </div>

       <div className="p-6 bg-slate-50/50 border-t border-slate-100 grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
             <div className="w-2.5 h-2.5 rounded-full bg-indigo-500"></div>
             <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Major Exams</span>
          </div>
          <div className="flex items-center gap-2">
             <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
             <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Events & Socials</span>
          </div>
       </div>
    </Card>
  );
};

export function StudentDashboard({ 
  data, 
  activeTab, 
  setActiveTab, 
  language, 
  setLanguage, 
  semester, 
  setSemester, 
  semesters, 
  switchRole,
  onLogout
}) {
  const t = translations[language];

  const todayQuote = useMemo(() => {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    return QUOTES[dayOfYear % QUOTES.length];
  }, []);

  const quickLinks = [
    { title: t?.student?.attendance_overview || "Overall Attendance", desc: "Current Status", icon: Target, tab: 'attendance', color: 'blue' },
    { title: t?.student?.events || "Campus Events", desc: "Latest Updates", icon: Award, tab: 'events', color: 'amber' }
  ];

  const renderContent = () => {
    const student = data?.students?.[0] || {};
    switch (activeTab) {
      case 'timetable': return <Timetable data={student.timetable || {}} t={t.timetable} />;
      case 'fees': return <Fees data={student.fees || []} t={t.fees} />;
      case 'marksheet': return <Marksheet data={student.marksheet || {}} t={t.marksheet} />;
      case 'courses': return <CoursesList courses={student.courses || []} t={t.courses} />;
      case 'sem_registration': return <SemesterRegistration />;
      case 'quiz': return <Quiz />;
      case 'exam_forms': return <ExamForms />;
      case 'library_books': return <LibraryBooks />;
      case 'library_issued': return <LibraryIssuedBooks />;
      case 'attendance': return <AttendanceOverview />;
      case 'events': return <CampusEvents />;
      default:
        return (
          <div className="grid grid-cols-12 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            
            {/* Premium Header */}
            <div className="col-span-12 relative overflow-hidden bg-[#1e293b] rounded-[2.5rem] p-10 border border-white/5 shadow-2xl">
               <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
               <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2"></div>
               
               <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  <div className="max-w-3xl">
                    <div className="flex items-center gap-3 mb-6">
                       <div className="flex -space-x-3">
                          <img 
                            src={data?.students?.[0]?.avatar || "https://images.unsplash.com/photo-1540510869882-6799bfd97652?w=128&h=128&fit=crop"} 
                            alt="Student" 
                            className="w-12 h-12 rounded-full border-4 border-[#1e293b] object-cover shadow-xl" 
                          />
                          <div className="w-12 h-12 rounded-full bg-indigo-600 border-4 border-[#1e293b] flex items-center justify-center shadow-xl">
                             <Sparkles size={20} className="text-white" />
                          </div>
                       </div>
                       <h1 className="text-4xl font-black text-white tracking-tighter leading-none">
                          {getGreeting()}, {data?.students?.[0]?.name?.split(' ')?.[0] || 'Student'}!
                       </h1>
                    </div>
                    
                    <p className="text-xl font-bold text-slate-400 mb-8 leading-tight max-w-xl">
                       Ready for another productive session? Your personalized academic path is updated as of <span className="text-indigo-400">April 2026</span>.
                    </p>

                    <div className="flex flex-wrap gap-4">
                       <div className="bg-white/5 backdrop-blur-md border border-white/10 px-5 py-3 rounded-2xl flex items-center gap-3 group hover:bg-white/10 transition-all cursor-default">
                          <Contact size={18} className="text-indigo-400" />
                          <div>
                             <p className="text-[9px] uppercase font-black text-slate-500 tracking-widest leading-none mb-1">Academic ID</p>
                             <p className="text-xs font-black text-white leading-none">{data?.students?.[0]?.rollNo || "2301301084"}</p>
                          </div>
                       </div>
                       <div className="bg-white/5 backdrop-blur-md border border-white/10 px-5 py-3 rounded-2xl flex items-center gap-3 group hover:bg-white/10 transition-all cursor-default">
                          <Fingerprint size={18} className="text-emerald-400" />
                          <div>
                             <p className="text-[9px] uppercase font-black text-slate-500 tracking-widest leading-none mb-1">Biometric Hash</p>
                             <p className="text-xs font-black text-white leading-none">40698-GU</p>
                          </div>
                       </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-6 min-w-[300px]">
                     <div className="bg-gradient-to-br from-indigo-500 to-blue-600 p-8 rounded-[2rem] shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
                        <Zap size={32} className="text-white/30 mb-3" />
                        <h2 className="text-lg font-black text-white leading-tight mb-1">Performance Insights</h2>
                        <p className="text-sm font-bold text-white/80">{data?.students?.[0]?.cgpa || "8.42"} CGPA · Excellent</p>
                        <div className="mt-4 flex justify-end">
                           <button onClick={() => setActiveTab('marksheet')} className="bg-white/20 backdrop-blur-md hover:bg-white/30 p-2 rounded-xl text-white transition-all active:scale-95">
                              <ChevronRight size={18} />
                           </button>
                        </div>
                     </div>
                     
                     <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-6 flex items-center gap-6">
                        <div className="relative w-20 h-20 shrink-0">
                           <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                              <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                              <circle cx="40" cy="40" r="34" fill="none" stroke="url(#progressGrad)" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${getSemesterProgress() * 2.136} 213.6`} />
                              <defs>
                                 <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#818cf8" />
                                    <stop offset="100%" stopColor="#6366f1" />
                                 </linearGradient>
                              </defs>
                           </svg>
                           <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-lg font-black text-white">{getSemesterProgress()}%</span>
                           </div>
                        </div>
                        <div>
                           <p className="text-[9px] uppercase font-black text-slate-500 tracking-widest mb-1">Semester Progress</p>
                           <p className="text-sm font-bold text-slate-300">Even Sem 2025–26</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>


            {/* Main Interactive Grid Layer */}
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
               
               {/* Streamlined Focused Links (Now on Top) */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {(quickLinks || []).map((link, idx) => (
                     <div 
                       key={idx} 
                       onClick={() => setActiveTab(link.tab)}
                       className="bg-white border border-slate-100 rounded-[2rem] p-6 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:border-indigo-100 transition-all group cursor-pointer flex flex-col items-center text-center justify-between min-h-[160px]"
                     >
                        <div className={`p-4 bg-${link.color}-50 text-${link.color}-500 rounded-2xl group-hover:rotate-12 transition-transform duration-500`}>
                           <link.icon size={28} />
                        </div>
                        <div>
                           <h3 className="text-sm font-black text-slate-800 tracking-tight mb-1">{link.title}</h3>
                           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t?.student?.read_more || "Details"}</p>
                        </div>
                     </div>
                  ))}
               </div>

               {/* Full Monthly Calendar (Now below buttons) */}
               <div className="flex-1 min-h-[500px]">
                  <MonthlyCalendar />
               </div>
            </div>

            {/* Persistent Notifications Sidefeed */}
            <div className="col-span-12 lg:col-span-4 bg-[#0f172a] rounded-[2.5rem] p-8 border border-white/5 shadow-2xl h-full flex flex-col max-h-[850px]">
               <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                     <BellRing size={24} className="text-indigo-400" />
                     <h2 className="text-xl font-black text-white">{t?.notifications?.notif || "Live Feed"}</h2>
                  </div>
                  <span className="w-3 h-3 bg-rose-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(244,63,94,0.5)]"></span>
               </div>

               <div className="flex-1 overflow-y-auto space-y-6 pr-2 custom-scrollbar">
                  {data?.notifications?.map?.((notif, idx) => (
                    <div key={notif.id || idx} className="bg-white/5 border border-white/5 rounded-3xl p-5 hover:bg-white/10 hover:border-white/10 transition-all group cursor-pointer relative overflow-hidden">
                       <div className={`absolute left-0 top-0 bottom-0 w-1 bg-${notif.color}-500/50`}></div>
                       <div className="flex justify-between items-start mb-2 pl-2">
                          <h3 className="font-black text-slate-200 text-sm leading-tight pr-4">{notif.title}</h3>
                          <span className="text-[10px] font-bold text-slate-500 whitespace-nowrap">{notif.time}</span>
                       </div>
                       <p className="text-xs font-medium text-slate-400 pl-2 mb-4 leading-relaxed">{notif.desc}</p>
                       <div className="flex items-center gap-2 pl-2">
                          <div className={`w-5 h-5 rounded-full bg-${notif.color}-500/20 flex items-center justify-center text-[9px] font-black text-${notif.color}-400`}>
                             {notif.by}
                          </div>
                          <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Authorized Feed</span>
                       </div>
                    </div>
                  ))}
               </div>

               <button className="mt-8 w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-black text-xs uppercase tracking-widest py-4 rounded-2xl transition-all active:scale-[0.98]">
                  {t?.notifications?.view_all || "View Complete History"}
               </button>
            </div>

          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-[#f8fafc] font-sans w-full overflow-hidden">
      
      <StudentSidebar activeTab={activeTab} setActiveTab={setActiveTab} t={t.sidebar} />
      
      <div className="flex-1 overflow-x-hidden flex flex-col relative w-full h-full">
        <header className="sticky top-0 bg-white/50 backdrop-blur-xl border-b border-slate-100 z-50 flex items-center justify-between p-6 w-full shrink-0">
          <div className="flex items-center gap-3">
             <button onClick={() => setActiveTab('dashboard')} className="md:hidden p-2 text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors">
                <LayoutGrid size={20} />
             </button>
             <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 hidden md:block">Geeta Digital Workspace <span className="text-indigo-200 mx-2">/</span> <span className="text-slate-900">{activeTab.replace('_', ' ')}</span></p>
          </div>
          
          <div className="flex items-center gap-4 ml-auto">
              <button 
                onClick={switchRole}
                className="flex items-center gap-2 bg-[#0f172a] hover:bg-slate-800 text-white px-5 py-2.5 rounded-2xl shadow-xl shadow-slate-900/20 font-black text-[10px] uppercase tracking-widest transition-all active:scale-95"
              >
                <Repeat size={14} />
                {t?.header?.switch_profile || "Switch Identity"}
              </button>
              
              
              <div className="h-8 w-px bg-slate-200"></div>

              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-colors">
                <Globe size={14} className="text-indigo-400" />
                <select 
                  value={language} 
                  onChange={e => setLanguage(e.target.value)}
                  className="bg-transparent border-none text-[10px] font-black cursor-pointer outline-none uppercase tracking-widest text-slate-600 pl-1"
                >
                  <option value="en">English (US)</option>
                  <option value="hi">हिंदी (IN)</option>
                </select>
              </div>
          </div>
        </header>

        <main className="p-6 md:p-10 flex-1 overflow-y-auto w-full custom-scrollbar">
           <div className="max-w-[1600px] mx-auto pb-20">
              {renderContent()}
           </div>
        </main>
      </div>
    </div>
  );
}

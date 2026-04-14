import React from 'react';
import { Sidebar } from './Sidebar';
import { DashboardSummary } from './DashboardSummary';
import { PerformanceGraph } from './PerformanceGraph';
import { InsightsEngine } from './InsightsEngine';
import { ActionPlan } from './ActionPlan';
import { AlertsPanel } from './AlertsPanel';
import { ChatAssistant } from './ChatAssistant';
import { CoursesList } from './CoursesList';
import { FocusAreas } from './FocusAreas';
import { Timetable } from './Timetable';
import { Fees } from './Fees';
import { Notifications } from './Notifications';
import { Marksheet } from './Marksheet';
import { Download, Globe, Repeat, LogOut } from 'lucide-react';
import { translations } from '../i18n';

export function ParentDashboard({ 
  data, 
  globalNotifications,
  globalAlerts,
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
  if (!data?.students?.[0]) return <div className="min-h-screen flex items-center justify-center font-black text-indigo-500 animate-pulse">Initializing Dashboard Data...</div>;

  const t = translations[language];

  return (
    <div className="flex flex-col md:flex-row h-screen print:h-auto bg-slate-50 print:bg-white overflow-hidden print:overflow-visible font-sans text-slate-800 print-wrapper w-full">
      
      {/* Persistent Responsive Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} student={data.students[0]} t={t.sidebar} />
      
      {/* Main Content Render Layout */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden w-full p-4 md:p-8 print-main">
         <div className="max-w-[1400px] mx-auto min-h-full pb-16">
           
            {/* Contextual Global Header */}
            <header className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                   <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-full inline-block">{t?.header?.parent_mode || "Parent Mode"}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-gray-800 tracking-tight">
                    {activeTab === 'dashboard' ? t.header.dashboard : 
                     activeTab === 'timetable' ? t.header.timetable : 
                     activeTab === 'fees'      ? t.header.fees : 
                     activeTab === 'marksheet' ? t.header.marksheet : t.header.notifications}
                </h2>
                <p className="text-gray-500 font-medium text-sm md:text-base">{t.header.details} {semester}</p>
              </div>
              
              <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto pb-1 lg:pb-0 shrink-0 no-print">
                
                <button 
                  onClick={switchRole}
                  className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-2xl shadow-xl shadow-indigo-100 font-black text-[10px] uppercase tracking-widest hover:bg-indigo-700 transition-all active:scale-95 shrink-0"
                >
                  <Repeat size={14} />
                  {t?.header?.switch_student || "Switch Profile"}
                </button>

                <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-2xl shadow-sm border border-slate-200 shrink-0 transition-colors hover:border-indigo-200">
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
                
                <button 
                  onClick={() => window.print()}
                  className="flex items-center gap-2 bg-white text-slate-600 px-4 py-2.5 rounded-2xl shadow-sm border border-slate-200 font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 hover:border-indigo-100 transition-all active:scale-95 shrink-0"
                >
                  <Download size={14} />
                  {t.header.download}
                </button>

                <button 
                  onClick={onLogout}
                  className="flex items-center gap-2 bg-rose-50 text-rose-600 px-4 py-2.5 border border-rose-100 rounded-2xl shadow-sm font-black text-[10px] uppercase tracking-widest hover:bg-rose-100 transition-all active:scale-95 shrink-0"
                >
                  <LogOut size={14} />
                  Logout
                </button>

                <div className="h-8 w-px bg-slate-200 hidden lg:block mx-1"></div>

                <div className="flex items-center gap-3 bg-slate-100/50 px-4 py-2 rounded-2xl border border-slate-200 shrink-0">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{t.header.selectTerm || "Term"}:</span>
                  <select 
                    value={semester} 
                    onChange={e => setSemester(Number(e.target.value))}
                    className="bg-transparent border-none text-slate-900 text-[10px] font-black cursor-pointer outline-none transition-shadow w-full sm:w-auto uppercase"
                  >
                    {semesters.map(s => <option key={s} value={s} className="font-bold">{s} Semester</option>)}
                  </select>
                </div>
              </div>
            </header>

            {/* Dashboard Rendering... */}
            {activeTab === 'dashboard' && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 flex flex-col gap-8 print-block">
                
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-stretch">
                  <div className="xl:col-span-2 w-full h-full print-safe">
                    <DashboardSummary 
                      student={data?.students?.[0]} 
                      attendance={data?.students?.[0]?.attendance} 
                      predictions={data?.students?.[0]?.predictions} 
                      delta={data?.students?.[0]?.delta} 
                      cgpa={data?.students?.[0]?.cgpa}
                      lastSemCgpa={data?.students?.[0]?.lastSemCgpa}
                      t={t.summary} 
                    />
                  </div>
                  <div className="xl:col-span-1 w-full h-full print-safe">
                    <AlertsPanel alerts={globalAlerts || []} t={t.alerts} />
                  </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-stretch">
                  <div className="xl:col-span-2 w-full min-h-[400px] h-full print-safe">
                    <PerformanceGraph marks={data?.students?.[0]?.marks || []} t={t.performance} />
                  </div>
                  <div className="xl:col-span-1 w-full min-h-[400px] h-full no-print">
                    <CoursesList courses={data?.students?.[0]?.courses || []} t={t.courses} />
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                  <div className="flex flex-col gap-6 h-full print-safe">
                    <div className="flex-1 min-h-[250px]">
                      <InsightsEngine insights={data?.students?.[0]?.insights || []} t={t.insights} />
                    </div>
                    <div>
                      <FocusAreas areas={data?.students?.[0]?.focusAreas || []} t={t.focus} />
                    </div>
                  </div>
                  <div className="min-h-[450px] lg:h-full print-safe">
                    <ActionPlan planData={data?.students?.[0]?.actionPlan || {}} t={t.actionPlan} />
                  </div>
                  <div className="min-h-[450px] lg:h-full no-print">
                    <ChatAssistant metadata={data?.students?.[0]} t={t.chat} />
                  </div>
                </div>
              </div>
            )}
            
            {/* Direct Views */}
            {activeTab === 'marksheet' && <div className="animate-in fade-in slide-in-from-bottom-2 duration-500"><Marksheet data={data?.students?.[0]?.marksheet || {}} t={t.marksheet} /></div>}
            {activeTab === 'timetable' && <div className="animate-in fade-in slide-in-from-bottom-2 duration-500"><Timetable data={data?.students?.[0]?.timetable || {}} t={t.timetable} /></div>}
            {activeTab === 'fees' && <div className="animate-in fade-in slide-in-from-bottom-2 duration-500"><Fees data={data?.students?.[0]?.fees || []} t={t.fees} /></div>}
            {activeTab === 'notifications' && <div className="animate-in fade-in slide-in-from-bottom-2 duration-500"><Notifications data={globalNotifications || []} t={t.notifications} /></div>}
         </div>
      </main>
    </div>
  );
}

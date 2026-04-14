import { Card } from "./Card";
import { TrendingUp, TrendingDown, Target, Clock, AlertTriangle } from "lucide-react";

export function DashboardSummary({ student, attendance, predictions, delta, t, cgpa, lastSemCgpa }) {
  if (!student) return <div className="animate-pulse h-48 bg-white/50 rounded-2xl"></div>;

  // Robust Attendance Handling
  const attVal = typeof attendance === 'number' ? attendance : (attendance?.percentage || 0);
  const attStatus = attendance?.status || (attVal >= 75 ? "Healthy" : "Critical");

  // Robust Delta (Growth) Calculation
  const currentDelta = delta || {
    status: (cgpa >= (lastSemCgpa || 0)) ? 'increment' : 'decrement',
    percentage: (lastSemCgpa > 0) ? (((cgpa - lastSemCgpa) / lastSemCgpa) * 100).toFixed(1) : 0
  };

  const firstPrediction = (predictions && predictions.length > 0) ? predictions[0] : (predictions?.predictedScore ? predictions : { predictedScore: 0, subject: "N/A", explanation: "No dynamic data available." });

  return (
    <Card className="flex flex-col gap-6 xl:gap-8 bg-gradient-to-br from-white/80 to-white/40 group h-full w-full print:break-inside-avoid shadow-sm border border-white">
      
      {/* Student Welcome Header */}
      <div className="flex items-center gap-5">
        <div className="relative">
          <img src={student?.avatar || "https://images.unsplash.com/photo-1540510869882-6799bfd97652?w=128&h=128&fit=crop"} className="w-14 h-14 md:w-16 md:h-16 rounded-full shadow-md object-cover border-2 border-white ring-2 ring-indigo-50 transition-transform group-hover:scale-105" alt="profile avatar" />
          <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center ${attVal >= 75 ? 'bg-emerald-500' : 'bg-red-500'}`}>
            <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
          </div>
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-gray-800 tracking-tight leading-tight">Hi, {student?.name?.split(' ')?.[0] || 'Student'}</h1>
          <p className="text-sm md:text-md text-gray-500 font-semibold">{student?.class || "Active"} <span className="opacity-40 px-1">•</span> <span className="text-indigo-600">{student?.section || "Sect A"}</span></p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 flex-1 items-stretch">
         
         {/* CGPA Delta Sub-card Vertical Layout */}
         <div className="bg-white/60 rounded-2xl p-4 md:p-5 flex flex-col justify-between border border-gray-100 shadow-[inset_0_2px_4px_rgba(255,255,255,0.6)]">
           <div className="flex flex-col items-center text-center">
             <div className={`mb-3 p-2.5 rounded-xl text-white shadow-sm inline-block ${currentDelta.status === 'increment' ? 'bg-emerald-500' : 'bg-rose-500'}`}>
               {currentDelta.status === 'increment' ? <TrendingUp size={24} strokeWidth={2.5}/> : <TrendingDown size={24} strokeWidth={2.5}/>}
             </div>
             
             <div className="flex items-center gap-2 mb-1">
                <span className={`text-3xl font-black ${currentDelta.status === 'increment' ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {currentDelta.percentage > 0 ? '+' : ''}{currentDelta.percentage}%
                </span>
                <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider translate-y-0.5">
                  {t?.vsLastSem || "vs Last Sem"}
                </span>
             </div>
             <p className="text-xs font-black text-gray-500 uppercase tracking-widest">Growth Delta</p>
           </div>
           
           <p className="text-xs text-gray-500 font-medium leading-relaxed mt-4 text-center border-t border-gray-200/60 pt-3">
              {t?.cgpaTracking || "Overall CGPA tracking metric compared against former parameters."}
           </p>
         </div>

         {/* Attendance Vertical Layout */}
         <div className="bg-white/60 rounded-2xl p-4 md:p-5 flex flex-col justify-between border border-gray-100 shadow-[inset_0_2px_4px_rgba(255,255,255,0.6)]">
           <div className="flex flex-col items-center text-center">
             <div className="mb-3 p-2.5 rounded-xl bg-blue-500 text-white shadow-sm inline-block">
               <Clock size={24} strokeWidth={2.5}/>
             </div>
             
             <span className="text-3xl font-black text-blue-700 mb-1 leading-none">{attVal}%</span>
             <p className="text-xs font-black text-gray-500 uppercase tracking-widest">{t?.attendance || "Attendance"}</p>
           </div>
           
           <div className="mt-4 border-t border-gray-200/60 pt-3 flex flex-col items-center">
              <span className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider mb-2 ${attVal >= 75 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                 {attStatus}
              </span>
              <p className="text-xs text-gray-500 font-medium leading-relaxed text-center">
                {attVal < 75 ? (t?.lowAtt || "Critically low attendance affects grades.") : (t?.healthy || "Healthy engagement levels tracked.")}
              </p>
           </div>
         </div>

         {/* Projected Best Vertical Layout */}
         <div className="bg-indigo-50/50 rounded-2xl p-4 md:p-5 flex flex-col justify-between border border-indigo-100 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8)]">
           <div className="flex flex-col items-center text-center">
             <div className="mb-3 p-2.5 rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-200 inline-block">
               <Target size={24} strokeWidth={2.5}/>
             </div>
             
             <span className="text-3xl font-black text-indigo-700 mb-1 leading-none">
                {firstPrediction?.predictedScore ?? 0}<span className="text-xl text-indigo-400 align-baseline">%</span>
              </span>
              <p className="text-xs font-black text-indigo-400 uppercase tracking-widest text-center truncate w-full max-w-[120px]">
                {firstPrediction?.subject || "Subject"}
              </p>
            </div>
            
            <p className="text-xs text-indigo-600/80 font-medium mt-4 text-center border-t border-indigo-200/60 pt-3 relative">
              <span className="block italic">"{firstPrediction?.explanation || "Data gathering in progress..."}"</span>
            </p>
         </div>

      </div>
    </Card>
  );
}

import { Card } from "./Card";
import { BookOpen } from "lucide-react";

export function CoursesList({ courses, t }) {
  return (
    <Card className="flex flex-col h-full bg-white shadow-sm border border-gray-100 w-full overflow-hidden">
      <div className="flex items-center gap-3 mb-5 shrink-0 px-1">
        <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
          <BookOpen size={24} />
        </div>
        <div>
          <h2 className="text-xl font-black text-gray-800">{t?.subAttend || "Subject Attendance"}</h2>
          <p className="text-xs text-gray-500 font-bold">{t?.track || "Track individual subject presence"}</p>
        </div>
      </div>
      
      <div className="flex flex-col gap-4 overflow-y-auto hide-scrollbar px-1 pb-2 flex-1">
        {courses?.map?.((course, idx) => (
          <div key={course.id || course.courseCode || idx} className="p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-sm transition-all group">
            <div className="flex justify-between items-start mb-2">
               <div>
                  <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest leading-none mb-1">{course.courseCode || "N/A"}</p>
                  <p className="text-sm font-bold text-gray-800 leading-tight block">{course.name}</p>
               </div>
               <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-full">{course.type || "Theory"}</span>
            </div>
            
            <div className="mt-4">
               <div className="flex justify-between items-end mb-1.5">
                  <p className="text-[10px] uppercase font-bold tracking-widest text-emerald-600 mb-1">{t?.teacher || "Teacher"}: <span className="text-gray-600">{course.teacher?.split?.(' ')?.slice?.(1)?.join?.(' ') || "Faculty"}</span></p>
                  <p className="text-[10px] font-black uppercase text-indigo-400 tracking-widest">{course.progress || 0}% {t?.completion || "completion"}</p>
               </div>
               <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-gradient-to-r from-indigo-400 to-indigo-600 h-2.5 rounded-full transition-all duration-1000 ease-out relative" style={{width: `${course.progress || 0}%`}}>
                    <div className="absolute inset-0 bg-white/20 w-full" style={{backgroundImage: 'linear-gradient(45deg,rgba(255,255,255,.15) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.15) 50%,rgba(255,255,255,.15) 75%,transparent 75%,transparent)', backgroundSize: '1rem 1rem'}}></div>
                  </div>
               </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

import { Card } from "./Card";
import { FileText, Award, AlertCircle, Download } from "lucide-react";

export function Marksheet({ data, t }) {
  if (!data) return <div className="animate-pulse h-64 bg-white/50 rounded-2xl"></div>;

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl pb-10 print:pb-0">
      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-3 w-full">
        <div className="flex items-center gap-3 flex-1 w-full">
          <div className="p-3 bg-white shadow-sm rounded-xl text-emerald-600 border border-emerald-100 shrink-0">
            <FileText size={24} />
          </div>
          <div className="min-w-0">
            <h2 className="text-2xl font-black text-gray-800 tracking-tight break-words">{t?.official || "Official Marksheet"}</h2>
            <p className="text-gray-500 font-medium text-sm truncate">{t?.report || "Academic performance report"} {data.semester}</p>
          </div>
        </div>
        
        <button 
          onClick={() => window.print()}
          className="no-print flex w-full sm:w-auto items-center justify-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-xl shadow-sm shadow-emerald-200 font-bold text-sm tracking-wide hover:bg-emerald-700 hover:shadow-md transition-all active:scale-95 shrink-0"
        >
          <Download size={16} />
          {t?.download || "Download Marksheet"}
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 print:grid-cols-2">
        <Card className={`flex items-center justify-between p-6 w-full print:break-inside-avoid ${data.status === 'PASS' || data.status === 'पास' ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'}`}>
           <div className="flex items-center gap-4">
             <div className={`p-3 rounded-xl shrink-0 ${data.status === 'PASS' || data.status === 'पास' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                {data.status === 'PASS' || data.status === 'पास' ? <Award size={28} /> : <AlertCircle size={28} />}
             </div>
             <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{t?.status || "Semester Status"}</p>
                <p className={`text-2xl font-black ${data.status === 'PASS' || data.status === 'पास' ? 'text-emerald-700' : 'text-red-700'}`}>{data.status}</p>
             </div>
           </div>
        </Card>
        
        <Card className="flex items-center justify-between w-full p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-indigo-100 print:break-inside-avoid">
           <div>
             <p className="text-xs font-bold text-blue-500 uppercase tracking-widest leading-none mb-1">{t?.cgpa || "Semester CGPA"}</p>
             <p className="text-4xl font-black text-blue-900 leading-none">{data.sgpa}</p>
           </div>
           <div className="p-3 bg-indigo-100/50 rounded-xl">
             <FileText size={28} className="text-indigo-600 opacity-50" />
           </div>
        </Card>
      </div>

      {/* Marks Table */}
      <Card className="p-0 overflow-x-auto print:overflow-visible bg-white border border-gray-200 shadow-sm w-full print:break-inside-avoid">
         <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 uppercase tracking-widest text-slate-500 text-[10px] font-bold">
                 <th className="p-4 border-r border-slate-200">{t?.subject || "Subject"}</th>
                 <th className="p-4 border-r border-slate-200 text-center w-24">{t?.credits || "Credits"}</th>
                 <th className="p-4 border-r border-slate-200 text-center w-24">{t?.score || "Score"}</th>
                 <th className="p-4 border-r border-slate-200 text-center w-24">{t?.grade || "Grade"}</th>
                 <th className="p-4 text-center w-32">{t?.result || "Result"}</th>
              </tr>
            </thead>
            <tbody>
              {data.subjects.map((sub, idx) => (
                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                   <td className="p-4 border-r border-slate-200 font-bold text-gray-800">{sub.subject}</td>
                   <td className="p-4 border-r border-slate-200 text-center font-semibold text-gray-500">{sub.credits}</td>
                   <td className="p-4 border-r border-slate-200 text-center font-bold text-gray-600">{sub.score}</td>
                   <td className="p-4 border-r border-slate-200 text-center font-black text-indigo-600 text-lg">{sub.grade}</td>
                   <td className="p-4 text-center">
                     <span className={`px-2 py-1 rounded text-[11px] uppercase tracking-widest font-black ${sub.grade === 'F' ? 'bg-red-100 text-red-700 print:bg-transparent print:text-gray-800' : 'bg-emerald-100 text-emerald-700 print:bg-transparent print:text-gray-800'}`}>
                        {sub.grade === 'F' ? (t?.result === "परिणाम" ? "फेल" : "FAIL") : (t?.result === "परिणाम" ? "पास" : "PASS")}
                     </span>
                   </td>
                </tr>
              ))}
            </tbody>
         </table>
      </Card>
    </div>
  );
}

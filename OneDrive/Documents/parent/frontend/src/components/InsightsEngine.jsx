import { Card } from "./Card";
import { BrainCircuit, CheckCircle2, XCircle, AlertCircle } from "lucide-react";

export function InsightsEngine({ insights, t }) {
  
  const getIcon = (type) => {
    if (type === 'negative') return <XCircle size={20} className="text-rose-500 shrink-0" />;
    if (type === 'warning') return <AlertCircle size={20} className="text-amber-500 shrink-0" />;
    return <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />;
  };

  const getBg = (type) => {
    if (type === 'negative') return "bg-rose-50 border-rose-100";
    if (type === 'warning') return "bg-amber-50 border-amber-100";
    return "bg-emerald-50 border-emerald-100";
  };
  
  const getBadge = (type) => {
    if (type === 'negative') return <span className="text-[10px] font-black uppercase text-rose-500 bg-rose-100/50 px-2 py-0.5 rounded-md self-end tracking-wider mt-1">{t?.negative || "Negative"}</span>;
    if (type === 'warning') return <span className="text-[10px] font-black uppercase text-amber-600 bg-amber-100/50 px-2 py-0.5 rounded-md self-end tracking-wider mt-1">{t?.warning || "Warning"}</span>;
    return <span className="text-[10px] font-black uppercase text-emerald-600 bg-emerald-100/50 px-2 py-0.5 rounded-md self-end tracking-wider mt-1">{t?.positive || "Positive"}</span>;
  }

  return (
    <Card className="flex flex-col h-full bg-white shadow-sm border border-gray-100 w-full relative overflow-hidden group">
      
      <div className="absolute -right-6 -top-6 text-indigo-50/50 rotate-12 transition-transform duration-700 group-hover:rotate-45 pointer-events-none">
         <BrainCircuit size={140} />
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <div className="mb-6 shrink-0">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-indigo-400 bg-indigo-50/50 px-2 py-1 rounded inline-block mb-1 border border-indigo-100">{t?.analysis || "AI Analysis"}</h3>
          <h2 className="text-2xl font-black text-gray-800 tracking-tight leading-none mb-1">{t?.engine || "Insights Engine"}</h2>
          <p className="text-xs text-gray-500 font-bold">{t?.intelligence || "Decision Intelligence logic derived from active term marks"}</p>
        </div>

        <div className="flex flex-col gap-3 flex-1 overflow-y-auto hide-scrollbar">
          {insights.map(i => (
            <div key={i.id} className={`flex flex-col p-4 rounded-xl border shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] transition-all hover:shadow-md ${getBg(i.type)}`}>
               <div className="flex gap-3">
                 {getIcon(i.type)}
                 <p className="text-sm font-semibold text-gray-800 leading-tight">{i.text}</p>
               </div>
               {getBadge(i.type)}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

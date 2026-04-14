import { Card } from "./Card";
import { Filter } from "lucide-react";

export function FocusAreas({ areas, t }) {
  return (
    <Card className="bg-gradient-to-r from-gray-800 to-slate-900 border-none shadow-md text-white w-full">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
           <Filter size={20} className="text-indigo-300" />
        </div>
        <div>
          <h2 className="text-xl font-black text-white leading-tight">{t?.areas || "Key Focus Areas"}</h2>
          <p className="text-xs font-medium text-slate-400 mt-0.5">{t?.critical || "Critical attributes heavily impacting GPA."}</p>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {areas?.map?.(area => (
          <span key={typeof area === 'object' ? (area.id || area.area) : area} className="px-3 py-1.5 bg-white/10 border border-white/20 rounded-lg text-sm font-bold text-indigo-100 shadow-sm backdrop-blur-md">
            {typeof area === 'object' ? area.area : area}
          </span>
        ))}
      </div>
    </Card>
  );
}

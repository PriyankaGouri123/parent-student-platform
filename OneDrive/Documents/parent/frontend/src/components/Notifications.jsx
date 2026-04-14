import { Card } from "./Card";
import { Bell, Info, AlertTriangle } from "lucide-react";

export function Notifications({ data, t }) {
  if (!data) return <div className="animate-pulse h-64 bg-white/50 rounded-2xl w-full"></div>;

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-white shadow-sm rounded-xl text-yellow-600 border border-yellow-100">
          <Bell size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">{t?.notif || "Notifications Dashboard"}</h2>
          <p className="text-gray-500 font-medium text-sm">{t?.active || "Active timeline of system alerts"}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {data.map(notif => (
          <Card key={notif.id} className="bg-white border-gray-200 shadow-sm flex items-start gap-4 p-5 hover:border-indigo-200 transition-colors cursor-pointer group">
             <div className={`p-3 rounded-full shrink-0 ${notif.type === 'alert' ? 'bg-rose-100 text-rose-600' : 'bg-indigo-100 text-indigo-600'}`}>
                {notif.type === 'alert' ? <AlertTriangle size={24} /> : <Info size={24} />}
             </div>
             <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-lg font-black text-gray-800 leading-tight group-hover:text-indigo-600 transition-colors">{notif.title}</h3>
                  <span className="text-[10px] uppercase font-black tracking-widest text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{notif.date}</span>
                </div>
                <p className="text-sm font-medium text-gray-600">{notif.desc}</p>
             </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

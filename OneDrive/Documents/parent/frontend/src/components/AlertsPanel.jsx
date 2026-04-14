import { Card } from "./Card";
import { AlertCircle, AlertTriangle, ShieldCheck } from "lucide-react";

export function AlertsPanel({ alerts, t }) {
  return (
    <Card className="flex flex-col h-full bg-white border border-gray-100 shadow-sm w-full">
      <div className="flex items-center gap-3 mb-6 shrink-0">
        <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl">
          <AlertCircle size={24} />
        </div>
        <div>
          <h2 className="text-xl font-black text-gray-800">{t?.sysAlerts || "System Alerts"}</h2>
          <p className="text-xs text-gray-500 font-bold">{t?.issues || "Active issues requiring attention"}</p>
        </div>
      </div>
      
      <div className="flex flex-col gap-3 flex-1 overflow-y-auto pr-1 hide-scrollbar">
        {(!alerts || alerts.length === 0) ? (
          <div className="flex flex-col items-center justify-center p-6 bg-emerald-50 rounded-2xl h-full border border-emerald-100">
            <ShieldCheck size={32} className="text-emerald-500 mb-2" />
            <p className="font-bold text-emerald-800">All Clear</p>
          </div>
        ) : (
          alerts.map((alert, idx) => (
            <div key={alert.id || idx} className="p-4 rounded-xl border bg-gradient-to-r from-red-50 to-white border-red-100 shadow-sm transition-transform hover:-translate-y-0.5">
              <div className="flex items-start gap-3">
                <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" />
                <p className="text-sm font-bold text-gray-800 leading-tight">{alert.desc || alert.message || "Alert received"}</p>
              </div>
              <div className="mt-3 flex justify-end">
                <span className="text-[10px] font-black uppercase tracking-wider text-rose-500 bg-rose-100/50 px-2 py-0.5 rounded-full">{alert.urgency || t?.urgency || "urgency"}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}

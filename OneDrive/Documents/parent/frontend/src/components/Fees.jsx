import { Card } from "./Card";
import { CreditCard, CheckCircle2, AlertCircle } from "lucide-react";

export function Fees({ data, t }) {
  if (!data) return <div className="animate-pulse h-64 bg-white/50 rounded-2xl w-full"></div>;

  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl pb-10">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-white shadow-sm rounded-xl text-teal-600 border border-teal-100">
          <CreditCard size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">{t?.financial || "Financial Ledger"}</h2>
          <p className="text-gray-500 font-medium text-sm">{t?.tracking || "Tracking university fee payments"}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-white border border-gray-200 shadow-sm p-6 text-center shadow-[inset_0_-2px_4px_rgba(0,0,0,0.02)]">
           <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{t?.total || "Total Assessed"}</p>
           <p className="text-3xl font-black text-gray-800 mt-1">₹{(data.total || 0).toLocaleString()}</p>
        </Card>
        
        <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 border border-emerald-100 shadow-sm p-6 text-center">
           <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest">{t?.paid || "Total Paid"}</p>
           <p className="text-3xl font-black text-emerald-700 mt-1 flex items-center justify-center gap-2">
             ₹{(data.paid || 0).toLocaleString()}
             <CheckCircle2 size={20} className="text-emerald-500" />
           </p>
        </Card>
        
        <Card className="bg-gradient-to-br from-rose-50 to-rose-100/50 border border-rose-100 shadow-sm p-6 text-center relative overflow-hidden group">
           <div className="absolute -right-4 -top-4 text-rose-200/50 rotate-12 transition-transform duration-700 group-hover:rotate-45 pointer-events-none">
             <AlertCircle size={80} />
           </div>
           
           <div className="relative z-10">
             <p className="text-xs font-bold text-rose-600 uppercase tracking-widest">{t?.pending || "Pending Dues"}</p>
             <p className="text-3xl font-black text-rose-700 mt-1 flex items-center justify-center gap-2">
               ₹{(data.pending || 0).toLocaleString()}
             </p>
           </div>
        </Card>
      </div>

      <Card className="p-0 overflow-hidden bg-white border border-gray-200 shadow-sm transition-all hover:shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase">
                 <th className="p-4 border-r border-slate-200 font-black text-xs tracking-widest">{t?.feeType || "Fee Type"}</th>
                 <th className="p-4 border-r border-slate-200 text-center font-black text-xs tracking-widest">{t?.total || "Total Assessed"}</th>
                 <th className="p-4 border-r border-slate-200 text-center font-black text-xs tracking-widest">{t?.paid || "Total Paid"}</th>
                 <th className="p-4 border-r border-slate-200 text-center font-black text-xs tracking-widest">{t?.pending || "Pending Dues"}</th>
                 <th className="p-4 text-center font-black text-xs tracking-widest">{t?.status || "Status"}</th>
              </tr>
            </thead>
            <tbody>
              {(data.breakdown || []).map((item, idx) => (
                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                   <td className="p-4 border-r border-slate-200 font-bold text-gray-800">{item.type}</td>
                   <td className="p-4 border-r border-slate-200 text-center font-bold text-gray-600">₹{(item.total || 0).toLocaleString()}</td>
                   <td className="p-4 border-r border-slate-200 text-center font-black text-emerald-600">₹{(item.paid || 0).toLocaleString()}</td>
                   <td className="p-4 border-r border-slate-200 text-center font-black text-rose-600">₹{(item.pending || 0).toLocaleString()}</td>
                   <td className="p-4 text-center">
                     {(item.pending || 0) > 0 ? (
                       <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 shadow-sm">{t?.payNow || "Pay Now"}</button>
                     ) : (
                       <span className="text-xs font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">{t?.paid || "Fully Paid"}</span>
                     )}
                   </td>
                </tr>
              ))}
              {(!data.breakdown || data.breakdown.length === 0) && (
                <tr>
                   <td colSpan={5} className="p-10 text-center text-slate-400 font-bold italic">No fee breakdown records available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

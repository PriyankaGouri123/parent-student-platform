import { Card } from "./Card";
import { Calendar } from "lucide-react";

export function Timetable({ data, t }) {
  if (!data) return <div className="animate-pulse h-64 bg-white/50 rounded-2xl w-full"></div>;

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const dayLabels = { monday: 'Monday', tuesday: 'Tuesday', wednesday: 'Wednesday', thursday: 'Thursday', friday: 'Friday', saturday: 'Saturday' };

  // Normalize data: Day-indexed object -> Row-based array
  const timeSlots = Array.from(new Set(
    days.flatMap(day => (data[day] || []).map(slot => slot.time))
  )).sort();

  const normalizedRows = timeSlots.map((time, idx) => {
    const row = { time, period: idx + 1 };
    days.forEach(day => {
      row[day] = (data[day] || []).find(slot => slot.time === time);
    });
    return row;
  });

  // Color map based on subject type
  const typeColors = {
    'Practical':       { badge: 'bg-emerald-100 text-emerald-700', card: 'border-emerald-200 hover:border-emerald-400 bg-emerald-50/30' },
    'Theory':          { badge: 'bg-indigo-100 text-indigo-700',   card: 'border-indigo-200 hover:border-indigo-400 bg-indigo-50/20' },
    'Projects/Thesis': { badge: 'bg-violet-100 text-violet-700',   card: 'border-violet-200 hover:border-violet-400 bg-violet-50/20' },
    'Seminar':         { badge: 'bg-amber-100 text-amber-700',     card: 'border-amber-200 hover:border-amber-400 bg-amber-50/20' },
    'Soft Skills':     { badge: 'bg-rose-100 text-rose-700',       card: 'border-rose-200 hover:border-rose-400 bg-rose-50/20' },
  };
  const getColors = (type) => typeColors[type] || { badge: 'bg-slate-100 text-slate-600', card: 'border-slate-200 bg-white' };

  return (
    <div className="flex flex-col gap-6 w-full max-w-full animate-in fade-in duration-700">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-white shadow-sm rounded-xl text-blue-600 border border-blue-100">
          <Calendar size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">{t?.weekly || "Weekly Timetable"}</h2>
          <p className="text-gray-500 font-medium text-sm">{t?.scheduled || "B.Tech. CSE – Block C – Semester 6"}</p>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-2 no-print">
        {Object.entries(typeColors).map(([type, c]) => (
          <span key={type} className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${c.badge}`}>{type}</span>
        ))}
        <span className="text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-slate-100 text-slate-400">Self Study</span>
      </div>

      <Card className="p-0 overflow-hidden bg-white border border-gray-200 shadow-sm transition-all hover:shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse" style={{ minWidth: '1200px' }}>
            <thead>
              <tr className="bg-slate-800 text-white uppercase">
                <th className="p-3 font-black text-[10px] tracking-widest w-[110px] sticky left-0 z-20 bg-slate-800 border-r border-slate-700">Period / Day</th>
                {days.map(day => (
                  <th key={day} className={`p-3 font-black text-[10px] tracking-widest text-center border-l border-slate-700 ${day === 'saturday' ? 'text-slate-400' : ''}`}>
                    {dayLabels[day]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {normalizedRows.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-20 text-center text-slate-400 font-bold uppercase tracking-widest italic bg-slate-50/50">No classes scheduled.</td>
                </tr>
              ) : (
                normalizedRows.map((row, idx) => (
                  <tr key={idx} className={`border-b border-slate-100 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'}`}>
                    {/* Period + Time column */}
                    <td className="p-3 sticky left-0 z-10 border-r border-slate-200 bg-inherit shadow-[2px_0_5px_rgba(0,0,0,0.04)]">
                      <div className="flex flex-col items-center text-center gap-0.5">
                        <span className="text-lg font-black text-indigo-600 leading-none">{row.period}</span>
                        <span className="text-[9px] font-bold text-slate-400 whitespace-nowrap">{row.time}</span>
                      </div>
                    </td>

                    {/* Day columns */}
                    {days.map(day => {
                      const slot = row[day];
                      const isEmpty = day === 'saturday' || !slot;
                      const isSelfStudy = slot?.subject === 'SELF STUDY';

                      if (isEmpty) {
                        return (
                          <td key={day} className="p-3 border-l border-slate-100 align-middle">
                            {day === 'saturday' ? (
                              <div className="flex items-center justify-center h-full min-h-[60px]">
                                <span className="text-[9px] font-black uppercase tracking-wider text-slate-300">—</span>
                              </div>
                            ) : null}
                          </td>
                        );
                      }

                      if (isSelfStudy) {
                        return (
                          <td key={day} className="p-2 border-l border-slate-100 align-middle">
                            <div className="flex items-center justify-center min-h-[60px] rounded-xl bg-slate-100/60 border border-dashed border-slate-200">
                              <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Self Study</span>
                            </div>
                          </td>
                        );
                      }

                      const colors = getColors(slot.type);
                      return (
                        <td key={day} className="p-2 border-l border-slate-100 align-top">
                          <div className={`flex flex-col gap-1 p-2.5 rounded-xl border transition-all hover:shadow-md cursor-default ${colors.card}`}>
                            <div className="flex items-center justify-between gap-1 mb-0.5">
                              <span className={`text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded-md ${colors.badge}`}>{slot.course}</span>
                              <span className={`text-[7px] font-black uppercase tracking-wider ${colors.badge} px-1.5 py-0.5 rounded-full opacity-80`}>{slot.type}</span>
                            </div>
                            <p className="font-black text-gray-800 text-[11px] leading-tight line-clamp-2">{slot.subject}</p>
                            <div className="mt-1 pt-1.5 border-t border-white/60 flex flex-col gap-0.5">
                              <p className="text-[9px] text-slate-500 font-bold flex items-center gap-1">
                                <span className="opacity-60">📍</span>{slot.room}
                              </p>
                              <p className="text-[9px] text-slate-600 font-black flex items-center gap-1">
                                <span className="opacity-60">👤</span>{slot.teacher}
                              </p>
                            </div>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

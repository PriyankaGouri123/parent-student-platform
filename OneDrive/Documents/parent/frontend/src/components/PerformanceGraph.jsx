import { Card } from "./Card";
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer, CartesianGrid, Area, AreaChart } from "recharts";
import { TrendingUp } from "lucide-react";

export function PerformanceGraph({ marks = [], t }) {
  // Format data specifically for graph visualization mapping test markers iteratively
  const graphData = [
    { name: t?.test1 || 'Test 1', ...marks.reduce((acc, curr) => ({...acc, [curr.subject]: curr.test1}), {}) },
    { name: t?.test2 || 'Test 2', ...marks.reduce((acc, curr) => ({...acc, [curr.subject]: curr.test2}), {}) },
    { name: t?.test3 || 'Test 3', ...marks.reduce((acc, curr) => ({...acc, [curr.subject]: curr.test3}), {}) },
    { name: t?.current || 'Current', ...marks.reduce((acc, curr) => ({...acc, [curr.subject]: curr.current}), {}) }
  ];

  // Colors mapping matching the aesthetic theme
  const colors = ["#4F46E5", "#06B6D4", "#F59E0B", "#10B981", "#8B5CF6"];

  return (
    <Card className="flex flex-col h-full bg-white shadow-sm border border-gray-100 w-full">
      <div className="flex items-center gap-3 mb-6 shrink-0">
        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
          <TrendingUp size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">{t?.perfTrend || "Performance Trends"}</h2>
          <p className="text-sm font-medium text-gray-500 mt-1">{t?.progress || "Overall academic progression map."}</p>
        </div>
      </div>
      
      <div className="flex-1 w-full min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={graphData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}}
              dy={10}
            />
            <Tooltip 
              contentStyle={{ 
                borderRadius: '16px', 
                border: 'none', 
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                fontWeight: 'bold',
                padding: '12px'
              }} 
            />
            
            {marks.map((m, idx) => (
              <Line 
                key={m.subject}
                type="monotone" 
                dataKey={m.subject} 
                stroke={colors[idx % colors.length]} 
                strokeWidth={4}
                dot={{r: 4, strokeWidth: 2}}
                activeDot={{r: 8, strokeWidth: 0}}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 flex flex-wrap gap-3 shrink-0 justify-center">
        {marks.map((m, idx) => (
           <div key={m.subject} className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
             <span className="w-3 h-3 rounded-full shadow-sm" style={{backgroundColor: colors[idx % colors.length]}}></span>
             <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">{m.subject}</span>
           </div>
        ))}
      </div>
    </Card>
  );
}

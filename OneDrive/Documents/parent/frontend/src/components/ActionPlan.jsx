import React, { useState, useEffect } from 'react';
import { Card } from "./Card";
import { ListTodo, CheckSquare, Square } from "lucide-react";

export function ActionPlan({ planData, t }) {
  // Safe Initialization
  const [tasks, setTasks] = useState([]);

  // Sync state if planData dynamically changes representing new semesters or language toggles
  useEffect(() => {
    const rawPlans = Array.isArray(planData) ? planData : (planData?.plan || planData?.tasks || []);
    if (!rawPlans || rawPlans.length === 0) {
       setTasks([]);
       return;
    }
    // Map diverse data formats (day/task/status vs id/text/completed)
    const normalized = rawPlans.map((p, idx) => ({
       id: p.id || p.day || idx,
       text: p.text || p.task || "Academic Task",
       completed: p.completed === true || p.status === 'completed'
    }));

    setTasks(current => normalized.map(p => {
       const existing = current?.find?.(c => c.id === p.id);
       return { ...p, completed: existing ? existing.completed : p.completed };
    }));
  }, [planData]);

  const toggleTask = (id) => {
    setTasks(prev => prev?.map?.(tData => 
      tData.id === id ? { ...tData, completed: !tData.completed } : tData
    ) || []);
  };

  const completedCount = tasks?.filter?.(tData => tData.completed).length || 0;
  const progressPercent = tasks?.length ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <Card className="flex flex-col h-full bg-white shadow-sm border border-gray-100 w-full relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gray-100">
        <div className="h-full bg-indigo-500 transition-all duration-700 ease-out" style={{width: `${progressPercent}%`}}></div>
      </div>

      <div className="flex items-start justify-between mb-6 mt-2 shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <ListTodo size={24} />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-gray-800 tracking-tight leading-tight">{t?.improvement || "Improvement Plan"}</h2>
            <p className="text-xs font-bold text-gray-500 mt-1">{t?.day7 || "7-Day targeted remediation schedule."}</p>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-2xl font-black text-indigo-600 leading-none mb-1">{progressPercent}%</span>
          <span className="text-[10px] font-black bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full uppercase tracking-widest">{completedCount}/{tasks.length} {t?.completed || "completed"}</span>
        </div>
      </div>

      <div className="bg-indigo-50/50 rounded-xl p-3 mb-4 border border-indigo-100 shrink-0">
        <p className="text-xs uppercase font-black text-indigo-400 tracking-widest mb-1 text-center">Auto-Targeting</p>
        <p className="text-center font-bold text-indigo-900">{planData.subject}</p>
      </div>

      <div className="flex flex-col gap-2 overflow-y-auto pr-1 hide-scrollbar flex-1 pb-4">
        {tasks.map((task) => (
          <div 
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className={`flex items-start gap-3 p-3.5 rounded-xl cursor-pointer transition-all border ${task.completed ? 'bg-indigo-50/60 border-indigo-100/50' : 'bg-white border-gray-200 hover:border-indigo-300 hover:shadow-sm'}`}
          >
            <div className={`mt-0.5 shrink-0 ${task.completed ? 'text-indigo-500' : 'text-gray-300'}`}>
              {task.completed ? <CheckSquare size={20} /> : <Square size={20} />}
            </div>
            <div>
              <p className={`text-[10px] font-black uppercase tracking-widest mb-0.5 ${task.completed ? 'text-indigo-400' : 'text-gray-400'}`}>{task.day}</p>
              <p className={`text-sm font-bold ${task.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>{task.task}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

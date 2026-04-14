import React, { useState } from 'react';
import { Card } from './Card';
import { 
  Users, Shield, Search, Filter, Edit3, Trash2, 
  Plus, Bell, LogOut, LayoutGrid, ChevronRight, 
  BarChart3, UserCheck, MessageSquare, Save, X, Repeat, Zap
} from 'lucide-react';

export function AdminDashboard({ data, updateData, onLogout, switchRole }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingStudent, setEditingStudent] = useState(null);
  const [newNotif, setNewNotif] = useState({ title: '', desc: '', type: 'info' });
  const [justSent, setJustSent] = useState(false);

  const students = data.students;

  const handleEditStudent = (student) => {
    setEditingStudent({ ...student });
  };

  const handleSaveStudent = () => {
    const newData = { ...data };
    const index = newData.students.findIndex(s => s.id === editingStudent.id);
    if (index !== -1) {
       newData.students[index] = editingStudent;
       updateData(newData);
       setEditingStudent(null);
    }
  };

  const handleSendNotif = (e) => {
    e.preventDefault();
    if (!newNotif.title || !newNotif.desc) return;

    const newData = { ...data };
    newData.notifications.unshift({
      id: Date.now(),
      ...newNotif,
      by: "ADM",
      time: "Just now",
      color: newNotif.type === 'alert' ? 'rose' : 'indigo',
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
    });
    updateData(newData);
    setNewNotif({ title: '', desc: '', type: 'info' });
    setJustSent(true);
    setTimeout(() => setJustSent(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans flex flex-col">
      {/* Top Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-2xl border-b border-slate-200/60 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-slate-900 rounded-xl shadow-xl shadow-slate-200">
             <Shield size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tighter leading-none">Admin Control Center</h1>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mt-1">Platform-Wide Governance</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
           <button 
             onClick={switchRole}
             className="flex items-center gap-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 px-5 py-2.5 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all"
           >
              <Repeat size={14} /> Switch View
           </button>
           <button 
             onClick={onLogout}
             className="flex items-center gap-2 bg-rose-50 hover:bg-rose-100 text-rose-600 px-5 py-2.5 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all"
           >
              <LogOut size={14} /> Terminate Session
           </button>
        </div>
      </header>

      <main className="pt-32 pb-20 px-8 max-w-7xl mx-auto w-full grid grid-cols-12 gap-8">
        
        {/* Statistics Row */}
        <div className="col-span-12 grid grid-cols-1 md:grid-cols-4 gap-6">
           <Card className="p-6 bg-white border border-slate-100 flex flex-col justify-between group">
              <div className="flex items-center justify-between mb-4">
                 <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <Users size={20} />
                 </div>
                 <span className="text-[10px] font-black text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full">+12%</span>
              </div>
              <div>
                 <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Total Students</p>
                 <p className="text-3xl font-black text-slate-900 tracking-tight">{students.length}</p>
              </div>
           </Card>
           <Card className="p-6 bg-white border border-slate-100 flex flex-col justify-between group">
              <div className="flex items-center justify-between mb-4">
                 <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <UserCheck size={20} />
                 </div>
                 <span className="text-[10px] font-black text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">Active</span>
              </div>
              <div>
                 <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Total Parents</p>
                 <p className="text-3xl font-black text-slate-900 tracking-tight">{data.parents.length}</p>
              </div>
           </Card>
           <Card className="p-6 bg-white border border-slate-100 flex flex-col justify-between group">
              <div className="flex items-center justify-between mb-4">
                 <div className="p-3 bg-rose-50 text-rose-600 rounded-xl group-hover:bg-rose-600 group-hover:text-white transition-all">
                    <Bell size={20} />
                 </div>
                 <span className="text-[10px] font-black text-rose-500 bg-rose-50 px-2 py-0.5 rounded-full">New</span>
              </div>
              <div>
                 <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Notifications</p>
                 <p className="text-3xl font-black text-slate-900 tracking-tight">{data.notifications.length}</p>
              </div>
           </Card>
           <Card className="p-6 bg-[#0f172a] border-0 text-white flex flex-col justify-between group overflow-hidden relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="flex items-center justify-between mb-4 relative z-10">
                 <div className="p-3 bg-white/10 rounded-xl text-white">
                    <BarChart3 size={20} />
                 </div>
              </div>
              <div className="relative z-10">
                 <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Platform Status</p>
                 <p className="text-xl font-black tracking-tight">Healthy · 99%</p>
              </div>
           </Card>
        </div>

        {/* Active Students Table */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
           <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black text-slate-900 tracking-tighter">Student Directory</h2>
              <div className="flex items-center gap-3">
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                    <input 
                      type="text" 
                      placeholder="Search ID/Name..." 
                      className="bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs font-bold focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                 </div>
                 <button className="bg-white border border-slate-200 p-2 rounded-xl text-slate-400 hover:text-indigo-600 transition-all"><Filter size={18} /></button>
              </div>
           </div>

           <Card className="bg-white border border-slate-100 shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden">
              <div className="overflow-x-auto">
                 <table className="w-full text-left border-collapse">
                    <thead>
                       <tr className="bg-slate-50/50 border-b border-slate-100">
                          <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Student</th>
                          <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Attendance</th>
                          <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">CGPA</th>
                          <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Actions</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                       {students.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.id.includes(searchTerm)).map(student => (
                          <tr key={student.id} className="hover:bg-slate-50/50 transition-colors group">
                             <td className="px-6 py-5">
                                <div className="flex items-center gap-4">
                                   <img src={student.avatar} alt="" className="w-10 h-10 rounded-full object-cover border-2 border-slate-100" />
                                   <div>
                                      <p className="text-sm font-black text-slate-800 tracking-tight">{student.name}</p>
                                      <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">ID: {student.id}</p>
                                   </div>
                                </div>
                             </td>
                             <td className="px-6 py-5">
                                <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${student.attendance > 75 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                                   {student.attendance}%
                                </span>
                             </td>
                             <td className="px-6 py-5 text-sm font-black text-slate-700">{student.cgpa}</td>
                             <td className="px-6 py-5">
                                <div className="flex items-center gap-2">
                                   <button 
                                     onClick={() => handleEditStudent(student)}
                                     className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                                   >
                                      <Edit3 size={16} />
                                   </button>
                                   <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all">
                                      <Trash2 size={16} />
                                   </button>
                                </div>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </Card>
        </div>

        {/* Side Controls */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
           
           {/* Global Notifications Form */}
           <div className="flex flex-col gap-6">
              <h3 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                 <Bell size={20} className="text-indigo-600" /> Push Broadcast
              </h3>
              <Card className="bg-white border border-slate-100 p-6 rounded-3xl shadow-xl shadow-slate-200/50">
                 <form onSubmit={handleSendNotif} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                       <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Notice Title</label>
                       <input 
                         type="text" 
                         value={newNotif.title}
                         onChange={e => setNewNotif({...newNotif, title: e.target.value})}
                         className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300"
                         placeholder="e.g. Exam Date Sheet Updated"
                       />
                    </div>
                    <div className="flex flex-col gap-2">
                       <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Detailed Content</label>
                       <textarea 
                         value={newNotif.desc}
                         onChange={e => setNewNotif({...newNotif, desc: e.target.value})}
                         className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold min-h-[100px] focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300"
                         placeholder="Explain the update in detail..."
                       />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                       <button 
                         type="button" 
                         onClick={() => setNewNotif({...newNotif, type: 'info'})}
                         className={`py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${newNotif.type === 'info' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-400 border-slate-100'}`}
                       >
                          Standard Info
                       </button>
                       <button 
                         type="button" 
                         onClick={() => setNewNotif({...newNotif, type: 'alert'})}
                         className={`py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${newNotif.type === 'alert' ? 'bg-rose-600 text-white border-rose-600' : 'bg-white text-slate-400 border-slate-100'}`}
                       >
                          Urgent Alert
                       </button>
                    </div>
                    <button 
                      type="submit"
                      disabled={justSent}
                      className={`font-black py-4 rounded-2xl flex items-center justify-center gap-2 text-xs uppercase tracking-widest shadow-xl transition-all active:scale-95 ${justSent ? 'bg-emerald-500 text-white' : 'bg-[#0f172a] hover:bg-slate-800 text-white shadow-slate-900/10'}`}
                    >
                       {justSent ? <UserCheck size={16} /> : <Zap size={16} />}
                       {justSent ? "Sent Successfully" : "Broadcast Notification"}
                    </button>
                 </form>
              </Card>
           </div>
           
           {/* Helpful Hints bar */}
           <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
              <MessageSquare size={28} className="text-indigo-300 mb-4" />
              <h4 className="text-xl font-black tracking-tight mb-2">Platform Power Tips</h4>
              <p className="text-sm font-bold text-indigo-100 leading-relaxed mb-6 italic opacity-80">
                 "Data changes in the admin panel are synchronized across all role views in real-time within this sandbox."
              </p>
              <button className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all">Learn Governance</button>
           </div>

        </div>
      </main>

      {/* Quick Edit Modal Backdrop */}
      {editingStudent && (
        <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-6 animate-in fade-in duration-300">
           <Card className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border border-slate-200 overflow-hidden flex flex-col p-8 md:p-10 animate-in zoom-in-95 duration-500">
              <div className="flex items-center justify-between mb-8">
                 <div className="flex items-center gap-4">
                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
                       <Edit3 size={24} />
                    </div>
                    <div>
                       <h3 className="text-xl font-black text-slate-900 tracking-tight">Edit Academic Record</h3>
                       <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Modifying Profile: {editingStudent.name}</p>
                    </div>
                 </div>
                 <button onClick={() => setEditingStudent(null)} className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                    <X size={24} />
                 </button>
              </div>

              <div className="flex flex-col gap-6">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                       <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Student Name</label>
                       <input 
                         type="text" 
                         value={editingStudent.name}
                         onChange={(e) => setEditingStudent({...editingStudent, name: e.target.value})}
                         className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-indigo-500/10 outline-none"
                       />
                    </div>
                    <div className="flex flex-col gap-2">
                       <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Active Attendance %</label>
                       <input 
                         type="number" 
                         value={editingStudent.attendance}
                         onChange={(e) => setEditingStudent({...editingStudent, attendance: Number(e.target.value)})}
                         className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-indigo-500/10 outline-none"
                       />
                    </div>
                 </div>
                 <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Current Cumulative GPA (CGPA)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      value={editingStudent.cgpa}
                      onChange={(e) => setEditingStudent({...editingStudent, cgpa: Number(e.target.value)})}
                      className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-black text-indigo-600 focus:ring-2 focus:ring-indigo-500/10 outline-none text-2xl"
                    />
                 </div>
                 <div className="bg-slate-50 p-6 rounded-3xl border border-dashed border-slate-200">
                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2 leading-none">Status Notice</p>
                    <p className="text-xs font-bold text-slate-500 leading-relaxed italic">"Updating academic records will trigger an automatic recalculation of AI insights and engagement plans for the parent and student portals."</p>
                 </div>
                 <div className="flex gap-3 pt-4">
                    <button 
                      onClick={handleSaveStudent}
                      className="flex-1 bg-indigo-600 hover:bg-slate-900 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 text-xs uppercase tracking-widest transition-all shadow-xl shadow-indigo-100 active:scale-95"
                    >
                       <Save size={18} /> Sync Changes
                    </button>
                    <button 
                      onClick={() => setEditingStudent(null)}
                      className="px-8 bg-slate-100 hover:bg-slate-200 text-slate-500 font-black py-4 rounded-2xl text-[10px] uppercase tracking-widest transition-all active:scale-95"
                    >
                       Cancel
                    </button>
                 </div>
              </div>
           </Card>
        </div>
      )}
    </div>
  );
}

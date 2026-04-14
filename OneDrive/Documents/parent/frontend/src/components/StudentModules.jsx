import React, { useState } from 'react';
import { Card } from './Card';
import { 
   BookOpen, HelpCircle, FileText, Library, 
   ListPlus, Printer, Search, RotateCcw, 
   CheckCircle2, Clock, ChevronRight, Filter,
   Bookmark, User, Calendar, CheckSquare, Award, Target, AlertCircle, MapPin
} from 'lucide-react';

const ModuleHeader = ({ title, subtitle, icon: Icon, color = "indigo" }) => (
  <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 animate-in fade-in slide-in-from-top-4 duration-500">
     <div className="flex items-center gap-4">
        <div className={`p-4 bg-${color}-500/10 text-${color}-600 rounded-2xl shadow-sm`}>
           <Icon size={32} />
        </div>
        <div>
           <h1 className="text-3xl font-black text-gray-800 tracking-tighter">{title}</h1>
           <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">{subtitle}</p>
        </div>
     </div>
     <div className="flex items-center gap-2">
        <div className="px-4 py-2 bg-white border border-gray-200 rounded-xl flex items-center gap-2 shadow-sm">
           <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
           <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Live Portal</span>
        </div>
     </div>
  </div>
);

// --- 1. Semester Registration ---
export const SemesterRegistration = () => {
  const studentInfo = {
    name: "Arjun Sharma",
    father: "Vikram Sharma",
    mother: "Meera Sharma",
    dob: "2005-03-15",
    email: "23bcse102.arjun@geetauniversity.edu.in",
    mobile: "9876543210",
    roll: "2301305542",
    enroll: "23BCSE102",
    program: "Bachelor of Technology in Computer Science & Engineering",
    semester: "VI Semester",
    abcId: "887766554433",
    regDate: "20-January-2026 11:45 AM"
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="animate-in fade-in duration-700 max-w-5xl mx-auto">
      <div className="no-print">
         <ModuleHeader title="Semester Registration" subtitle="Home / Registration / Details" icon={ListPlus} />
      </div>

      <Card className="bg-white border-0 shadow-2xl rounded-[2.5rem] overflow-hidden print:shadow-none print:border-0">
         {/* Print Optimized Header */}
         <div className="p-8 md:p-12 bg-gradient-to-r from-slate-900 to-indigo-900 text-white flex justify-between items-center no-print">
            <div>
               <h2 className="text-2xl font-black tracking-tight mb-2">Registration Receipt</h2>
               <p className="opacity-70 text-sm font-bold uppercase tracking-widest">Academic Session 2025-26</p>
            </div>
            <button 
               onClick={handlePrint}
               className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-2xl border border-white/20 transition-all font-black text-xs uppercase tracking-widest"
            >
               <Printer size={18} /> Print Form
            </button>
         </div>

         <div className="p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
               {/* Personal Details */}
               <section>
                  <h3 className="text-xs font-black text-indigo-600 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                     <User size={14} /> Personal Identity
                  </h3>
                  <div className="space-y-4">
                     {[
                        { label: "Full Name", value: studentInfo.name },
                        { label: "Father's Name", value: studentInfo.father },
                        { label: "Mother's Name", value: studentInfo.mother },
                        { label: "Date of Birth", value: studentInfo.dob },
                        { label: "Personal Email", value: studentInfo.email },
                        { label: "Mobile Number", value: studentInfo.mobile },
                     ].map((item, i) => (
                        <div key={i} className="flex justify-between border-b border-gray-100 pb-2">
                           <span className="text-sm font-bold text-gray-400">{item.label}</span>
                           <span className="text-sm font-black text-gray-800">{item.value}</span>
                        </div>
                     ))}
                  </div>
               </section>

               {/* Academic Details */}
               <section>
                  <h3 className="text-xs font-black text-emerald-600 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                     <Bookmark size={14} /> Academic Record
                  </h3>
                  <div className="space-y-4">
                     {[
                        { label: "Roll Number", value: studentInfo.roll },
                        { label: "Enrollment ID", value: studentInfo.enroll },
                        { label: "Program", value: studentInfo.program },
                        { label: "Current Sem", value: studentInfo.semester },
                        { label: "ABC ID", value: studentInfo.abcId },
                        { label: "Registered On", value: studentInfo.regDate },
                     ].map((item, i) => (
                        <div key={i} className="flex flex-col border-b border-gray-100 pb-2">
                           <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{item.label}</span>
                           <span className="text-sm font-black text-gray-800">{item.value}</span>
                        </div>
                     ))}
                  </div>
               </section>
            </div>

            {/* Declaration */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 italic text-slate-500 text-sm leading-relaxed relative">
               <div className="absolute -top-3 left-8 bg-white px-4 py-1 rounded-full border border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Candidate Declaration
               </div>
               "I hereby declare that all the information provided above is true to the best of my knowledge. I understand that any discrepancy found later may lead to the cancellation of my semester registration and associated administrative actions as per University policy."
               <div className="mt-8 flex justify-end gap-12">
                  <div className="text-center">
                     <div className="w-32 h-px bg-slate-300 mb-2"></div>
                     <span className="text-[10px] font-black uppercase text-slate-400">Student Signature</span>
                  </div>
                  <div className="text-center">
                     <div className="w-32 h-px bg-slate-300 mb-2"></div>
                     <span className="text-[10px] font-black uppercase text-slate-400">Registrar Stamp</span>
                  </div>
               </div>
            </div>
         </div>
      </Card>
    </div>
  );
};

// --- 2. Quiz ---
export const Quiz = () => {
  const completedQuizzes = [
    { title: "Advanced Data Structures & Algorithms", date: "02 April 2026", time: "10:00 - 10:30", questions: 20, score: "18/20", status: "Completed" },
    { title: "Operating Systems - Process Management", date: "28 March 2026", time: "14:15 - 14:45", questions: 15, score: "14/15", status: "Completed" },
    { title: "AI Ethics & Global Standards", date: "21 March 2026", time: "09:00 - 09:20", questions: 10, score: "10/10", status: "Completed" },
    { title: "Frontend Engineering - Quiz 2", date: "15 March 2026", time: "11:30 - 11:50", questions: 12, score: "11/12", status: "Completed" },
  ];

  return (
    <div className="animate-in fade-in duration-700">
      <ModuleHeader title="Online Quizzes" subtitle="Home / Assessment / Quizzes" icon={HelpCircle} color="emerald" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         {completedQuizzes.map((quiz, i) => (
            <Card key={i} className="bg-white hover:border-emerald-200 transition-all group overflow-hidden border border-gray-100 shadow-xl">
               <div className="flex items-start justify-between p-6">
                  <div className="flex items-center gap-4">
                     <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:bg-emerald-600 group-hover:text-white transition-all">
                        <CheckSquare size={24} />
                     </div>
                     <div>
                        <h3 className="font-black text-gray-800 leading-tight mb-1">{quiz.title}</h3>
                        <p className="text-xs font-bold text-gray-400 flex items-center gap-2">
                           <Calendar size={12} /> {quiz.date} · <Clock size={12} /> {quiz.time}
                        </p>
                     </div>
                  </div>
                  <div className="text-right">
                     <p className="text-lg font-black text-emerald-600">{quiz.score}</p>
                     <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Final Score</p>
                  </div>
               </div>
               <div className="px-6 py-4 bg-gray-50 flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                     Total Questions: <span className="text-gray-800">{quiz.questions}</span>
                  </span>
                  <button className="text-xs font-black text-indigo-600 uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all">
                     View Results <ChevronRight size={14} />
                  </button>
               </div>
            </Card>
         ))}
      </div>
    </div>
  );
};

// --- 3. Library Books ---
export const LibraryBooks = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const allBooks = [
    { title: "Neural Networks & Deep Learning", category: "AI/ML", publisher: "O'Reilly Media", author: "Michael Nielsen", qty: 2 },
    { title: "Clean Code: A Handbook of Agile Software", category: "Programming", publisher: "Prentice Hall", author: "Robert C. Martin", qty: 5 },
    { title: "Design Patterns: Elements of Reusable Object-Oriented", category: "Engineering", publisher: "Addison-Wesley", author: "Gamma, Helm, Johnson", qty: 3 },
    { title: "The Pragmatic Programmer", category: "B.Tech CSE", publisher: "Factor Private", author: "Andrew Hunt", qty: 4 },
    { title: "Artificial Intelligence: A Modern Approach", category: "Sciences", publisher: "Pearson", author: "Russell & Norvig", qty: 1 },
    { title: "Cracking the Coding Interview", category: "Career", publisher: "CareerCup", author: "Gayle Laakmann", qty: 6 },
    { title: "Introduction to Algorithms", category: "Mathematics", publisher: "MIT Press", author: "Cormen, Leiserson", qty: 2 },
    { title: "Compilers: Principles, Tech & Tools", category: "Engineering", publisher: "Pearson Edu", author: "Aho, Sethi", qty: 3 },
  ];

  const filteredBooks = allBooks.filter(book => 
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-in fade-in duration-700">
      <ModuleHeader title="Library Database" subtitle="Home / Library / Catalog" icon={Library} color="orange" />
      
      <div className="flex flex-col md:flex-row gap-4 mb-8">
         <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
               type="text" 
               placeholder="Search by book name or author..." 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-bold text-sm"
            />
         </div>
         <div className="flex items-center gap-2">
            <button className="p-4 bg-white border border-gray-200 rounded-2xl text-gray-400 hover:text-orange-500 hover:border-orange-200 transition-all">
               <Filter size={20} />
            </button>
            <button 
               onClick={() => setSearchTerm('')}
               className="p-4 bg-white border border-gray-200 rounded-2xl text-gray-400 hover:text-rose-500 hover:border-rose-200 transition-all"
            >
               <RotateCcw size={20} />
            </button>
         </div>
      </div>

      <Card className="bg-white border border-gray-100 shadow-xl rounded-3xl overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-slate-50 border-b border-gray-100">
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">#</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Book Title</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Category</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Author</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Stock</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Action</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                  {filteredBooks.map((book, i) => (
                     <tr key={i} className="hover:bg-orange-50/30 transition-colors">
                        <td className="px-6 py-4 text-xs font-black text-gray-400">{i + 1}</td>
                        <td className="px-6 py-4">
                           <p className="text-sm font-black text-gray-800">{book.title}</p>
                           <p className="text-[10px] font-bold text-gray-400">{book.publisher}</p>
                        </td>
                        <td className="px-6 py-4">
                           <span className="px-3 py-1 bg-gray-100 text-gray-600 font-bold rounded-lg text-[10px] uppercase tracking-wider">
                              {book.category}
                           </span>
                        </td>
                        <td className="px-6 py-4 text-xs font-bold text-gray-600">{book.author}</td>
                        <td className="px-6 py-4">
                           <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${book.qty > 2 ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                              <span className="text-xs font-black text-gray-700">{book.qty}</span>
                           </div>
                        </td>
                        <td className="px-6 py-4">
                           <button className="text-[10px] font-black uppercase tracking-widest text-orange-600 hover:text-orange-700">Reserve</button>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </Card>
    </div>
  );
};

// --- 4. Attendance Overview ---
export const AttendanceOverview = () => {
  const attendanceData = [
    { program: "B.Tech. CSE", sem: "6 Semester", course: "Theory of Automata(CS3601)", total: 31, attended: 22, percent: 71 },
    { program: "B.Tech. CSE", sem: "6 Semester", course: "Cloud Computing(CS3602)", total: 18, attended: 16, percent: 89 },
    { program: "B.Tech. CSE", sem: "6 Semester", course: "Cloud Computing Lab(CS3640)", total: 44, attended: 36, percent: 82 },
    { program: "B.Tech. CSE", sem: "6 Semester", course: "Project \u2013 II(CS3670)", total: 44, attended: 38, percent: 86 },
    { program: "B.Tech. CSE", sem: "6 Semester", course: "Seminar \u2013 I(CS3671)", total: 19, attended: 15, percent: 79 },
    { program: "B.Tech. CSE", sem: "6 Semester", course: "Soft Skills \u2013 VI(SE3601)", total: 34, attended: 29, percent: 85 },
    { program: "B.Tech. CSE", sem: "6 Semester", course: "Aptitude & Reasoning \u2013 V(SE3602)", total: 14, attended: 14, percent: 100 },
    { program: "B.Tech. CSE", sem: "6 Semester", course: "General Proficiency(GP3601)", total: 0, attended: 0, percent: 0 },
    { program: "B.Tech. CSE", sem: "6 Semester", course: "Problem Solving with C++ Lab(CS3641)", total: 36, attended: 32, percent: 89 },
    { program: "B.Tech. CSE", sem: "6 Semester", course: "Software Engineering(CS3603)", total: 20, attended: 17, percent: 85 },
    { program: "B.Tech. CSE", sem: "6 Semester", course: "Software Engineering Lab(CS3459)", total: 20, attended: 18, percent: 90 },
  ];

  return (
    <div className="animate-in fade-in duration-700">
      <ModuleHeader title="Overall Attendance" subtitle="Home / Academic / Attendance Percentage" icon={Target} color="blue" />
      
      <div className="mb-8 p-8 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-[2.5rem] text-white shadow-xl flex items-center justify-between overflow-hidden relative">
         <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
         <div>
            <h2 className="text-4xl font-black tracking-tighter mb-1">84.64%</h2>
            <p className="text-xs font-bold uppercase tracking-widest opacity-70">Overall Aggregate Percentage</p>
         </div>
         <div className="px-6 py-2 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
            <p className="text-[10px] font-black uppercase tracking-widest">Active Term</p>
         </div>
      </div>

      <Card className="bg-white border border-gray-100 shadow-xl rounded-3xl overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-slate-50 border-b border-gray-100">
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">#</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Course Description</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Periods</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Attended</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Percent</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                  {attendanceData.map((item, i) => (
                     <tr key={i} className="hover:bg-blue-50/30 transition-colors group">
                        <td className="px-6 py-4 text-xs font-black text-gray-400 group-hover:text-blue-600 transition-colors">{i + 1}</td>
                        <td className="px-6 py-4">
                           <p className="text-sm font-black text-gray-800">{item.course}</p>
                           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.program} \u2022 {item.sem}</p>
                        </td>
                        <td className="px-6 py-4 text-sm font-bold text-gray-600">{item.total}</td>
                        <td className="px-6 py-4 text-sm font-bold text-gray-600">{item.attended}</td>
                        <td className="px-6 py-4">
                           <div className="flex items-center gap-3">
                              <span className={`text-sm font-black w-10 ${item.percent >= 75 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                 {item.percent}%
                              </span>
                              <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden hidden md:block">
                                 <div 
                                    className={`h-full ${item.percent >= 75 ? 'bg-emerald-500' : 'bg-rose-500'}`}
                                    style={{ width: `${item.percent}%` }}
                                 ></div>
                              </div>
                           </div>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </Card>
    </div>
  );
};

// --- 5. Campus Events ---
export const CampusEvents = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const events = [
    { title: "Hackforge 2.0", venue: "F-Block Hub", type: "In Campus", detail: "Technical Coding Challenge", start: "2026-04-14", end: "2026-04-15", time: "09:20 - 16:00", status: "Applied" },
    { title: "Influencer Visit: Santu Kumar", venue: "GU Campus", type: "In Campus", detail: "Media Interaction Session", start: "2026-04-14", end: "2026-04-14", time: "09:20 - 16:00", status: "Closed" },
    { title: "GU Cricket Team Practice", venue: "GU Cricket Ground", type: "In Campus", detail: "Training for SGT Tournament", start: "2026-04-14", end: "2026-04-16", time: "09:30 - 16:00", status: "Apply" },
    { title: "Manali Educational Tour", venue: "Manali", type: "Out Campus", detail: "Edu-Tour Experience", start: "2026-04-14", end: "2026-04-14", time: "09:00 - 23:59", status: "Apply" },
    { title: "Snehal's TV Campus Shoot", venue: "Main Gate", type: "In Campus", detail: "YouTube Channel Recording", start: "2026-04-11", end: "2026-04-11", time: "09:20 - 16:00", status: "Closed" },
    { title: "Amritsar Tour", venue: "Amritsar", type: "Out Campus", detail: "Heritage Foundation Tour", start: "2026-04-11", end: "2026-04-11", time: "09:00 - 16:35", status: "Closed" },
    { title: "Laxmi Academy Match", venue: "Panipat", type: "Out Campus", detail: "Friendly Cricket Match", start: "2026-04-10", end: "2026-04-10", time: "09:30 - 15:30", status: "Closed" },
    { title: "Inter-dept Badminton", venue: "F-Block Court", type: "In Campus", detail: "Annual Sports Tournament", start: "2026-04-07", end: "2026-04-08", time: "09:20 - 16:00", status: "Closed" },
  ];

  return (
    <div className="animate-in fade-in duration-700">
      <ModuleHeader title="Campus Events" subtitle="Home / Campus Life / Events" icon={Award} color="amber" />
      
      <div className="bg-amber-50 border border-amber-200 p-6 rounded-[2rem] mb-8 flex items-start gap-4 shadow-sm">
         <div className="p-3 bg-amber-500 text-white rounded-2xl shrink-0 shadow-lg shadow-amber-500/20">
            <AlertCircle size={24} />
         </div>
         <p className="text-sm font-semibold text-amber-900 leading-relaxed italic">
            "Dear Student, You can apply for events only during the event's designated start and end time. Applications will not be accepted after the end time, and attendance will not be updated in your portal if you miss this window."
         </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
         <div className="md:col-span-2 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input type="text" placeholder="Search events..." className="w-full pl-10 pr-4 py-3 bg-white border border-gray-100 rounded-2xl shadow-sm outline-none font-bold text-xs" />
         </div>
         <div className="relative">
            <div className="flex items-center gap-2 bg-white border border-gray-100 rounded-2xl px-4 py-3 shadow-sm h-full">
               <Filter size={14} className="text-gray-400" />
               <select className="bg-transparent border-none text-[10px] font-black uppercase tracking-widest outline-none w-full">
                  <option>All Types</option>
                  <option>In Campus</option>
                  <option>Out Campus</option>
               </select>
            </div>
         </div>
         <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl py-3 shadow-xl shadow-indigo-600/20 transition-all active:scale-95">
            Reset Filters
         </button>
      </div>

      <Card className="bg-white border border-gray-100 shadow-xl rounded-3xl overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-slate-50 border-b border-gray-100">
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">#</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Event Detail</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Venue</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Schedule</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Action</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                  {events.map((evt, i) => (
                     <tr key={i} className="hover:bg-amber-50/30 transition-colors group">
                        <td className="px-6 py-4 text-xs font-black text-gray-400">{i + 1}</td>
                        <td className="px-6 py-4">
                           <p className="text-sm font-black text-gray-800">{evt.title}</p>
                           <div className="flex items-center gap-2 mt-1">
                              <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${
                                 evt.type === 'In Campus' ? 'bg-indigo-50 text-indigo-600' : 'bg-rose-50 text-rose-600'
                              }`}>
                                 {evt.type}
                              </span>
                              <span className="text-[9px] font-bold text-gray-400 truncate max-w-[150px]">{evt.detail}</span>
                           </div>
                        </td>
                        <td className="px-6 py-4">
                           <div className="flex items-center gap-2 text-gray-500">
                              <MapPin size={12} className="shrink-0" />
                              <span className="text-xs font-bold leading-none">{evt.venue}</span>
                           </div>
                        </td>
                        <td className="px-6 py-4">
                           <p className="text-[10px] font-black text-gray-700 mb-1">{evt.start} \u2192 {evt.end}</p>
                           <p className="text-[9px] font-bold text-gray-400 flex items-center gap-1 uppercase tracking-widest"><Clock size={10} /> {evt.time}</p>
                        </td>
                        <td className="px-6 py-4">
                           {evt.status === 'Applied' ? (
                              <button className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-emerald-600 cursor-default">
                                 <CheckCircle2 size={12} /> Applied
                              </button>
                           ) : evt.status === 'Apply' ? (
                              <button className="bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all shadow-sm">
                                 Apply Now
                              </button>
                           ) : (
                              <span className="text-[9px] font-black uppercase tracking-widest text-gray-300">Expired</span>
                           )}
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </Card>
    </div>
  );
};

// --- 6. Mentor portal ---
export const MentorMentee = () => {
  const mentorLogs = [
    { p: "No issues", s: "Focus on semester VI exams and NPTEL registration.", c: "Student is performing well academically; needs to follow regular schedule.", date: "18-December-2025" },
    { p: "Satisfied with progress", s: "Inquired about summer internship opportunities.", c: "Advised to prepare resume and portfolio for upcoming placement drives.", date: "24-March-2026" },
  ];

  return (
    <div className="animate-in fade-in duration-700">
      <ModuleHeader title="Mentor Mentee" subtitle="Home / Support / Professional Interaction" icon={Users} color="cyan" />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
         <Card className="bg-gradient-to-br from-[#0f172a] to-slate-800 p-8 rounded-[2.5rem] border-0 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <Users className="text-cyan-400 mb-4" size={32} />
            <h3 className="text-xs font-black uppercase tracking-widest text-cyan-400 mb-1">Assigned Mentor</h3>
            <p className="text-xl font-black tracking-tight mb-2">Dr. Sameer Gupta</p>
            <p className="text-[10px] font-bold text-slate-400 opacity-80 uppercase tracking-widest">Dept. of Computer Science</p>
         </Card>
         <div className="md:col-span-2 bg-indigo-50 border border-indigo-100 p-8 rounded-[2.5rem] flex items-center gap-6">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100">
               <FileText size={28} />
            </div>
            <div>
               <h4 className="font-black text-slate-800 leading-tight mb-1">Weekly Touchpoint</h4>
               <p className="text-sm font-medium text-slate-500 leading-relaxed max-w-sm">Every Wednesday at 3:00 PM in block D-401 for academic and career counseling.</p>
            </div>
         </div>
      </div>

      <Card className="bg-white border border-gray-100 shadow-xl rounded-3xl overflow-hidden">
         <div className="p-6 border-b border-gray-50 flex items-center justify-between">
            <h2 className="text-sm font-black text-gray-800 uppercase tracking-[0.1em]">Interaction History</h2>
            <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline transition-all">Download Log</button>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-slate-50 border-b border-gray-100">
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">#</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Parent Discussion</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Student Sentiment</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Conclusion</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Date</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                  {mentorLogs.map((log, i) => (
                     <tr key={i} className="hover:bg-cyan-50/20 transition-colors group">
                        <td className="px-6 py-4 text-xs font-black text-gray-400">{i + 1}</td>
                        <td className="px-6 py-4 text-xs font-bold text-gray-600 max-w-[200px] leading-relaxed">{log.p}</td>
                        <td className="px-6 py-4 text-xs font-bold text-gray-800 max-w-[200px] leading-relaxed italic">{log.s}</td>
                        <td className="px-6 py-4 text-xs font-medium text-gray-500 max-w-[250px] leading-relaxed border-l-2 border-indigo-50 pl-8">{log.c}</td>
                        <td className="px-6 py-4 text-xs font-black text-gray-700 whitespace-nowrap">{log.date}</td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </Card>
    </div>
  );
};

export const LibraryIssuedBooks = () => {
  const issues = [
     { cat: "Engineering", book: "Digital Control Systems", no: "L-9082", date: "10-04-2026", expire: "25-04-2026", fine: 0, status: "Active" },
     { cat: "Software", book: "Refactoring UI", no: "L-1123", date: "02-04-2026", expire: "17-04-2026", fine: 20, status: "Overdue" },
  ];

  return (
    <div className="animate-in fade-in duration-700">
      <ModuleHeader title="Book Issue Report" subtitle="Home / Library / Status" icon={Library} color="indigo" />
      
      <Card className="bg-white border border-gray-100 shadow-xl rounded-3xl overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-slate-50 border-b border-gray-100">
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Category</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Book Name</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Issue Date</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Return By</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Fine</th>
                     <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Status</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                  {issues.map((iss, i) => (
                     <tr key={i} className="group">
                        <td className="px-6 py-4 text-xs font-black text-gray-500 uppercase">{iss.cat}</td>
                        <td className="px-6 py-4">
                           <p className="text-sm font-black text-gray-800">{iss.book}</p>
                           <p className="text-[10px] font-bold text-gray-400">ID: {iss.no}</p>
                        </td>
                        <td className="px-6 py-4 text-xs font-bold text-gray-600">{iss.date}</td>
                        <td className="px-6 py-4 text-xs font-bold text-gray-600">{iss.expire}</td>
                        <td className="px-6 py-4">
                           <span className={`text-xs font-black ${iss.fine > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                              ₹{iss.fine}
                           </span>
                        </td>
                        <td className="px-6 py-4">
                           <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                              iss.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                           }`}>
                              {iss.status}
                           </span>
                        </td>
                     </tr>
                  ))}
                  {issues.length === 0 && (
                     <tr>
                        <td colSpan="6" className="px-6 py-12 text-center text-gray-400 font-bold italic">No active book issues found.</td>
                     </tr>
                  )}
               </tbody>
            </table>
         </div>
      </Card>
    </div>
  );
};

export const ExamForms = () => (
  <div className="animate-in fade-in h-48 flex items-center justify-center bg-gray-50 rounded-[2.5rem] border border-dashed border-gray-200">
     <p className="font-black text-gray-400 uppercase tracking-widest">Exam Center Module Ready</p>
  </div>
);

// Pruned unused exports
export const Feedback = null;
export const SummerAssessment = null;
export const LMS = null;
export const TicketSupport = null;

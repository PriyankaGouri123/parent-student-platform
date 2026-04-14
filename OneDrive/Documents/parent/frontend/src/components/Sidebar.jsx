import { LayoutDashboard, Calendar, CreditCard, Bell, FileText } from "lucide-react";

export function Sidebar({ activeTab, setActiveTab, student, t }) {
  const navItems = [
    { id: 'dashboard', label: t?.dashboard || 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'marksheet', label: t?.marksheet || 'Marksheet', icon: <FileText size={20} /> },
    { id: 'timetable', label: t?.timetable || 'Timetable', icon: <Calendar size={20} /> },
    { id: 'fees', label: t?.fees || 'Fees', icon: <CreditCard size={20} /> },
    { id: 'notifications', label: t?.notifications || 'Notifications', icon: <Bell size={20} /> },
  ];

  return (
    <div className="no-print w-full md:w-64 bg-white border-b md:border-r border-gray-200 flex flex-col p-4 md:p-6 shadow-sm z-10 shrink-0 h-auto md:h-screen md:sticky md:top-0">
      <div className="flex md:flex-col justify-between items-center md:items-start mb-4 md:mb-10 w-full gap-4">
        <h1 className="text-xl md:text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600 flex items-center gap-2">
          EduInsight <span className="text-[10px] font-bold text-white bg-indigo-500 px-1.5 py-0.5 rounded-full tracking-wider uppercase mt-1 hidden md:block">Beta</span>
        </h1>
        {student && (
          <div className="flex md:hidden flex-row items-center gap-3">
             <img src={student.avatar} className="w-8 h-8 rounded-full border border-gray-200" alt="profile" />
          </div>
        )}
      </div>
      
      <nav className="flex flex-row md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0 w-full hide-scrollbar flex-1">
        {navItems.map(item => (
          <button 
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex items-center gap-2 md:gap-3 px-4 py-2 md:py-3 rounded-xl font-semibold transition-all whitespace-nowrap shrink-0 md:shrink border ${
              activeTab === item.id 
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-200 border-transparent" 
                : "text-gray-500 hover:bg-indigo-50 hover:text-indigo-600 border-transparent hover:border-indigo-100"
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>
      
      {student && (
        <div className="mt-auto hidden md:flex items-center gap-3 pt-4 border-t border-gray-100">
          <img src={student.avatar} className="w-10 h-10 rounded-full border border-gray-200" alt="profile" />
          <div className="text-left w-full truncate">
            <p className="text-sm font-bold text-gray-800 truncate">{student.name}</p>
            <p className="text-xs text-gray-500 truncate">{student.class}</p>
          </div>
        </div>
      )}
    </div>
  );
}

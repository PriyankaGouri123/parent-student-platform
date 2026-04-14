import React, { useEffect, useState } from 'react';
import { Auth } from './components/Auth';
import { RoleSelection } from './components/RoleSelection';
import { ParentDashboard } from './components/ParentDashboard';
import { StudentDashboard } from './components/StudentDashboard';
import { LandingPage } from './components/LandingPage';
import { AdminDashboard } from './components/AdminDashboard';
import { INITIAL_DATA } from './lib/initialData';

function App() {
  const [view, setView] = useState('landing'); // landing, auth, role, admin, parent, student
  const [activeTab, setActiveTab] = useState('dashboard');
  const [semester, setSemester] = useState(6);
  const [language, setLanguage] = useState('en');
  const [data, setData] = useState(null);
  
  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(null);

  const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

  // 1. Initialize logic
  useEffect(() => {
    // Load Data
    const storedData = localStorage.getItem('geeta_platform_data');
    let platformData = INITIAL_DATA;
    
    try {
      if (storedData) {
        const parsed = JSON.parse(storedData);
        // Migration & Sanitization: Ensure required structures exist
        if (parsed.students && parsed.students[0]) {
           if (!parsed.students[0].marks) parsed.students[0].marks = INITIAL_DATA.students[0].marks;
           platformData = parsed;
        } else {
           // Corrupt data structure, fallback to initial
           localStorage.setItem('geeta_platform_data', JSON.stringify(INITIAL_DATA));
        }
      } else {
        localStorage.setItem('geeta_platform_data', JSON.stringify(INITIAL_DATA));
      }
    } catch (e) {
      localStorage.setItem('geeta_platform_data', JSON.stringify(INITIAL_DATA));
    }
    setData(platformData);

    // Load Auth with SELF-HEALING
    const storedLogin = localStorage.getItem('isLoggedIn');
    const storedRole = localStorage.getItem('role');
    
    const validRoles = ['parent', 'student'];
    
    if (storedLogin === 'true' && validRoles.includes(storedRole)) {
       setIsLoggedIn(true);
       setRole(storedRole);
       setView(storedRole);
    } else if (storedLogin === 'true') {
       // INVALID ROLE (e.g. 'admin' or corruption) -> Reset Session
       console.warn("Self-Healing: Invalid/Retired role detected. Resetting session.");
       localStorage.removeItem('isLoggedIn');
       localStorage.removeItem('role');
       setIsLoggedIn(false);
       setRole(null);
       setView('landing');
    }
  }, []);

  // Update localStorage whenever data changes
  useEffect(() => {
    if (data) {
      localStorage.setItem('geeta_platform_data', JSON.stringify(data));
    }
  }, [data]);

  // Handlers
  const handleLogin = (authenticatedRole) => {
    localStorage.setItem('isLoggedIn', 'true');
    setIsLoggedIn(true);
    setView('role');
  };

  const handleSelectRole = (selectedRole) => {
    localStorage.setItem('role', selectedRole);
    setRole(selectedRole);
    setView(selectedRole);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('role');
    setIsLoggedIn(false);
    setRole(null);
    setView('landing');
  };

  const switchRole = () => {
    setView('role');
  };

  const updateData = (newData) => {
    setData(newData);
  };

  // Route Guard / Protection
  useEffect(() => {
    // If we're on a dashboard but role is missing or invalid, go back to role selection or landing
    if (isLoggedIn && !['parent', 'student', 'role'].includes(view)) {
       setView('role');
    }
    if (!isLoggedIn && ['role', 'parent', 'student'].includes(view)) {
      setView('landing');
    }
  }, [isLoggedIn, view]);

  // View Router
  if (!data) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
       <p className="text-slate-400 font-bold animate-pulse">Initializing Platform...</p>
    </div>
  );

  switch (view) {
    case 'landing':
      return <LandingPage onStart={() => setView('auth')} />;
    case 'auth':
      return <Auth onLogin={handleLogin} onCancel={() => setView('landing')} />;
    case 'role':
      return <RoleSelection onSelectRole={handleSelectRole} />;
    case 'parent':
      return (
        <ParentDashboard 
          data={data} 
          globalNotifications={data.notifications}
          globalAlerts={data.alerts}
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          language={language}
          setLanguage={setLanguage}
          semester={semester}
          setSemester={setSemester}
          semesters={semesters}
          switchRole={switchRole}
          onLogout={handleLogout}
        />
      );
    case 'student':
      return (
        <StudentDashboard 
          data={data} 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          language={language}
          setLanguage={setLanguage}
          semester={semester}
          setSemester={setSemester}
          semesters={semesters}
          switchRole={switchRole}
          onLogout={handleLogout}
        />
      );
    default:
      return <LandingPage onStart={() => setView('auth')} />;
  }
}

export default App;

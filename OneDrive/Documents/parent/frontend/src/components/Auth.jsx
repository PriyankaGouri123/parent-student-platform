import React, { useState } from 'react';
import { Lock, User, LogIn, ArrowLeft, AlertCircle, Sparkles, Mail, Eye, EyeOff } from 'lucide-react';

export function Auth({ onLogin, onCancel }) {
  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Mock validation
    if (username.length < 3) {
      setError('Identifier must be at least 3 characters.');
      return;
    }
    if (password.length < 3) {
      setError('Credential must be at least 3 characters.');
      return;
    }

    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden font-sans p-6">
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-indigo-400/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-indigo-100/50 border border-slate-200 relative z-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
        
        <button onClick={onCancel} className="absolute top-8 left-8 text-slate-400 hover:text-indigo-600 transition-colors flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest group">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back
        </button>

        <div className="text-center mb-10 mt-6">
          <div className="flex items-center justify-center gap-2 mb-4">
             <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-200">
                <Sparkles size={24} className="text-white" />
             </div>
          </div>
          <h1 className="text-3xl font-black text-slate-900 mb-2 tracking-tighter">
            {isSignup ? "Create Account" : "Welcome Back"}
          </h1>
          <p className="text-slate-500 font-bold text-sm tracking-tight text-balance">
            {isSignup ? "Join the AI-driven academic future." : "Sign into your unified dashboard portal."}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 animate-in fade-in zoom-in-95 duration-300">
             <AlertCircle size={20} className="text-rose-500 shrink-0 mt-0.5" />
             <p className="text-sm font-black text-rose-700 leading-tight">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-1">Identity / Email</label>
            <div className="relative group">
              <input 
                type="text" 
                value={username}
                onChange={e => setUsername(e.target.value)}
                className={`w-full bg-slate-50 border-2 ${error ? 'border-rose-200 focus:border-rose-500' : 'border-slate-100 focus:border-indigo-500'} text-slate-800 text-sm rounded-2xl py-4 pl-12 pr-4 font-bold outline-none transition-all placeholder:font-medium placeholder:text-slate-300`}
                placeholder="Your ID or username"
                required
              />
              <User size={18} className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${error ? 'text-rose-400' : 'text-slate-300 group-focus-within:text-indigo-500'}`} />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-1">Security Credential</label>
            <div className="relative group">
              <input 
                type={showPassword ? "text" : "password"} 
                value={password}
                onChange={e => setPassword(e.target.value)}
                className={`w-full bg-slate-50 border-2 ${error ? 'border-rose-200 focus:border-rose-500' : 'border-slate-100 focus:border-indigo-500'} text-slate-800 text-sm rounded-2xl py-4 pl-12 pr-4 font-bold outline-none transition-all placeholder:font-medium placeholder:text-slate-300`}
                placeholder="••••••••"
                required
              />
              <Lock size={18} className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${error ? 'text-rose-400' : 'text-slate-300 group-focus-within:text-indigo-500'}`} />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-indigo-500 px-2"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {!isSignup && (
            <div className="flex justify-end">
               <button type="button" className="text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:underline">Forgot access?</button>
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-indigo-600 hover:bg-slate-900 text-white font-black py-5 rounded-2xl mt-4 shadow-xl shadow-indigo-100 transition-all active:scale-[0.97] flex items-center justify-center gap-2.5 uppercase tracking-widest text-xs"
          >
            <LogIn size={18} />
            {isSignup ? "Create & Sign In" : "Proceed to Dashboard"}
          </button>
        </form>

        <div className="mt-10 text-center pt-8 border-t border-slate-100">
           <button 
             onClick={() => { setIsSignup(!isSignup); setError(''); }}
             className="text-xs font-bold text-slate-500 hover:text-indigo-600 transition-colors"
           >
             {isSignup ? "Already have an account? Sign In" : "Don't have access? Create Signup Request"}
           </button>
        </div>

        <div className="mt-8 text-center px-4">
           <p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest leading-relaxed">
             Secure Sandbox Environment — Any Credentials valid for demonstration purposes.
           </p>
        </div>
      </div>
    </div>
  );
}

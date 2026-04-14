import React, { useState, useRef, useEffect } from 'react';
import { Card } from "./Card";
import { Send, Bot, Sparkles } from "lucide-react";

export function ChatAssistant({ metadata, t }) {
  const [messages, setMessages] = useState([
    { role: 'ai', content: t?.smart ? `${t?.smart} (${metadata?.courses?.[0]?.name || "Academic Portfolio"})` : `I'm analyzing your data. Ask me how to improve ${metadata?.courses?.[0]?.name || "Academic Portfolio"}.` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);
  
  // Re-sync initial automated context query
  useEffect(() => {
    setMessages([{ role: 'ai', content: t?.smart ? `${t?.smart} (${metadata?.weakSubject})` : `I'm analyzing your data. Ask me how to improve ${metadata?.weakSubject}.` }]);
  }, [metadata, t]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg.content, metadata })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'ai', content: data.reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'ai', content: "Connection error." }]);
    }
    setLoading(false);
  };

  return (
    <Card className="flex flex-col h-full bg-gray-900 border-gray-800 shadow-xl w-full relative overflow-hidden">
      
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

      <div className="flex items-center gap-3 mb-6 shrink-0 relative z-10 border-b border-gray-800 pb-5">
        <div className="p-2.5 bg-indigo-500/20 text-indigo-400 rounded-xl relative">
          <Bot size={24} />
          <Sparkles size={12} className="absolute -top-1 -right-1 text-yellow-400" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white tracking-tight leading-tight">{t?.aiAssis || "AI Assistant"}</h2>
          <p className="text-xs font-bold text-indigo-200 mt-1 opacity-90">{t?.smart || "Smart generative engine for academic querying"}</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto hide-scrollbar flex flex-col gap-4 mb-4 relative z-10 min-h-[200px]">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'self-end bg-indigo-600 text-white rounded-t-2xl rounded-bl-2xl' : 'self-start bg-gray-800 text-gray-200 rounded-t-2xl rounded-br-2xl border border-gray-700'} p-3.5 shadow-sm`}>
            <p className="text-sm font-medium leading-relaxed">{m.content}</p>
          </div>
        ))}
        {loading && (
          <div className="self-start bg-gray-800 border border-gray-700 p-3.5 rounded-2xl flex items-center gap-1.5">
            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></span>
            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '0.15s'}}></span>
            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '0.3s'}}></span>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="relative z-10 shrink-0 mt-2">
        <div className="relative flex items-center">
          <input 
            type="text" 
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={t?.ask || "Ask a question..."}
            className="w-full bg-gray-800 border-none text-white text-sm rounded-xl py-3.5 pl-4 pr-12 focus:ring-2 focus:ring-indigo-500 placeholder-gray-500 font-medium outline-none"
          />
          <button 
            type="submit" 
            disabled={loading || !input.trim()}
            className="absolute right-2 p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-indigo-600 transition-colors"
          >
            <Send size={16} />
          </button>
        </div>
      </form>
    </Card>
  );
}

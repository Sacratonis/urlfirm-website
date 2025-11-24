import React, { useState } from 'react';
import { saveLink } from '../services/storageService';
import { ShortLink } from '../types';
import { Link as LinkIcon, ArrowRight, Scissors, Zap, Shield, Ban } from 'lucide-react';

interface HeroProps {
  onLinkCreated: (links: ShortLink[]) => void;
}

export const Hero: React.FC<HeroProps> = ({ onLinkCreated }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [customAlias, setCustomAlias] = useState('');

  const handleShorten = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);

    try {
      let shortCode = customAlias.trim();
      
      // Generate random if empty
      if (!shortCode) {
        shortCode = Math.random().toString(36).substring(2, 8);
      }

      // Clean shortcode
      shortCode = shortCode.replace(/[^a-zA-Z0-9-_]/g, '');
      if (!shortCode) shortCode = Math.random().toString(36).substring(2, 8);

      // Simulate brief processing time for better UX
      await new Promise(resolve => setTimeout(resolve, 600));

      const newLink: ShortLink = {
        id: crypto.randomUUID(),
        originalUrl: url,
        shortCode,
        createdAt: Date.now(),
        clicks: 0,
        tags: ['link'],
        aiTitle: new URL(url).hostname,
        isAiGenerated: false
      };

      const updatedLinks = saveLink(newLink);
      onLinkCreated(updatedLinks);
      setUrl('');
      setCustomAlias('');
    } catch (error) {
      console.error("Error creating link", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative w-full max-w-5xl mx-auto pt-8 md:pt-16 pb-20 flex flex-col items-center text-center px-4 overflow-hidden">
      
      {/* Decorative background glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-brand-400/20 rounded-full blur-[120px] -z-10 animate-pulse-slow pointer-events-none"></div>

      <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-8 leading-tight animate-slide-up">
        Free URL Shortener <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-brand-500 to-indigo-600">
          for Maximum Impact
        </span>
      </h1>

      <p className="text-lg md:text-xl text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed font-light animate-slide-up [animation-delay:100ms]">
        The best free URL shortener for modern businesses. Create custom short links, 
        track performance, and engage customers effectively with our AI-powered tool.
      </p>

      <div className="w-full max-w-2xl mx-auto relative z-10 animate-slide-up [animation-delay:200ms]">
        <div className="glass-panel p-2.5 md:p-3 rounded-[24px] shadow-2xl shadow-brand-900/10 ring-1 ring-white/60">
          <form onSubmit={handleShorten} className="flex flex-col gap-3">
            <div className="relative group">
               <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-600 transition-colors pointer-events-none">
                 <LinkIcon size={20} />
               </div>
               <input
                type="url"
                required
                placeholder="Paste your long URL here..."
                className="w-full h-14 md:h-16 pl-14 pr-6 bg-white border border-slate-200 group-hover:border-brand-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 rounded-xl outline-none text-lg text-slate-800 placeholder:text-slate-400 transition-all"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-600 transition-colors pointer-events-none">
                  <Scissors size={18} />
                </div>
                <input 
                  type="text" 
                  placeholder="Alias (optional)" 
                  className="w-full h-12 md:h-14 pl-12 pr-4 bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/10 rounded-xl outline-none transition-all text-slate-700 font-medium"
                  value={customAlias}
                  onChange={(e) => setCustomAlias(e.target.value)}
                />
              </div>
              
              <button 
                type="submit" 
                disabled={loading}
                className="h-12 md:h-14 px-8 bg-slate-900 hover:bg-slate-800 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 text-white font-bold rounded-xl shadow-xl shadow-slate-900/10 transition-all flex items-center justify-center gap-2 whitespace-nowrap min-w-[160px]"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Shorten URL <ArrowRight size={18} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
        
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div className="flex flex-col items-center gap-2 text-slate-600">
            <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center"><Zap size={14} strokeWidth={3} /></div>
            <span className="text-xs font-bold">Lightning Fast</span>
          </div>
          <div className="flex flex-col items-center gap-2 text-slate-600">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center"><Ban size={14} strokeWidth={3} /></div>
            <span className="text-xs font-bold">No Ads</span>
          </div>
          <div className="flex flex-col items-center gap-2 text-slate-600">
            <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center"><Shield size={14} strokeWidth={3} /></div>
            <span className="text-xs font-bold">Secure & Safe</span>
          </div>
        </div>
      </div>
    </section>
  );
};
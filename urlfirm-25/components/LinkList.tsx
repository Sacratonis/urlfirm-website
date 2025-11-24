import React, { useState } from 'react';
import { ShortLink } from '../types';
import { incrementClicks, deleteLink } from '../services/storageService';
import { Copy, ExternalLink, Trash2, BarChart2, Sparkles, Check, ArrowRight } from 'lucide-react';

interface LinkListProps {
  links: ShortLink[];
  onLinksUpdated: (links: ShortLink[]) => void;
}

export const LinkList: React.FC<LinkListProps> = ({ links, onLinksUpdated }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, shortCode: string) => {
    const fullUrl = `urlfirm.com/${shortCode}`;
    navigator.clipboard.writeText(fullUrl);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleVisit = (id: string, originalUrl: string) => {
    const updatedLinks = incrementClicks(id);
    onLinksUpdated(updatedLinks);
    window.open(originalUrl, '_blank', 'noopener,noreferrer');
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this link?")) {
      const updatedLinks = deleteLink(id);
      onLinksUpdated(updatedLinks);
    }
  };

  if (links.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 md:py-24 text-center animate-fade-in">
        <div className="w-32 h-32 relative mb-6">
            <div className="absolute inset-0 bg-brand-100 rounded-full opacity-20 animate-pulse-slow"></div>
            <div className="w-full h-full flex items-center justify-center relative z-10">
                <Sparkles className="text-brand-300 w-16 h-16" />
            </div>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">No links generated yet</h3>
        <p className="text-slate-500 max-w-xs mx-auto leading-relaxed">
          Paste a long URL in the box above to create your first smart link.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-slate-800 font-bold text-xl flex items-center gap-2">
          <BarChart2 className="text-brand-500" size={22} />
          Your Links
        </h3>
        <span className="text-xs font-bold text-brand-700 bg-brand-50 border border-brand-100 px-3 py-1 rounded-full">
          {links.length} Active
        </span>
      </div>
      
      <div className="grid gap-5">
        {links.map((link) => (
          <div key={link.id} className="bg-white rounded-2xl p-5 md:p-6 border border-slate-200 shadow-sm hover:shadow-lg hover:border-brand-200 hover:-translate-y-0.5 transition-all duration-300 group">
            <div className="flex flex-col md:flex-row gap-6">
              
              {/* Main Info */}
              <div className="flex-1 min-w-0 space-y-3">
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-3">
                        <h4 className="font-bold text-slate-900 truncate text-lg">
                            {link.aiTitle || new URL(link.originalUrl).hostname}
                        </h4>
                        {link.createdAt > Date.now() - 1000 * 60 * 5 && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-700 uppercase tracking-wide">New</span>
                        )}
                    </div>
                    <a 
                    href={link.originalUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-sm text-slate-400 truncate hover:text-brand-600 transition-colors flex items-center gap-1"
                    >
                    {link.originalUrl} <ArrowRight size={12} />
                    </a>
                </div>

                <div className="flex flex-wrap gap-2">
                  {link.tags.map((tag, i) => (
                    <span key={i} className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-slate-50 text-slate-600 border border-slate-100">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions & Stats */}
              <div className="flex flex-col sm:flex-row md:flex-col justify-between items-start sm:items-center md:items-end gap-4 pl-0 md:pl-6 md:border-l border-slate-100 min-w-[240px]">
                
                {/* Short Link Display */}
                <div className="w-full flex items-center justify-between bg-slate-50 rounded-xl border border-slate-200 p-1.5 pr-2 group-hover:border-brand-200 group-hover:bg-brand-50/30 transition-colors">
                   <div className="flex items-center overflow-hidden px-2">
                        <span className="text-slate-400 text-sm select-none font-medium">urlfirm.com/</span>
                        <span className="text-brand-700 font-bold text-sm truncate ml-0.5">{link.shortCode}</span>
                   </div>
                   <button 
                      onClick={() => handleCopy(link.id, link.shortCode)}
                      className={`p-2 rounded-lg transition-all duration-200 ${copiedId === link.id ? 'bg-green-500 text-white shadow-md shadow-green-500/20' : 'bg-white text-slate-500 hover:text-brand-600 shadow-sm'}`}
                      title="Copy to clipboard"
                    >
                      {copiedId === link.id ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                </div>

                <div className="flex items-center gap-2 w-full justify-between">
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs font-bold px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-100">
                    <BarChart2 size={14} className="text-brand-500" />
                    {link.clicks} clicks
                  </div>

                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => handleVisit(link.id, link.originalUrl)}
                      className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
                      title="Test Link"
                    >
                      <ExternalLink size={18} />
                    </button>

                    <button 
                      onClick={() => handleDelete(link.id)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors ml-1"
                      title="Delete Link"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
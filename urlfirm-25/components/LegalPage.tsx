import React from 'react';

interface LegalPageProps {
  title: string;
  content: React.ReactNode;
  lastUpdated?: string;
}

export const LegalPage: React.FC<LegalPageProps> = ({ title, content, lastUpdated }) => {
  return (
    <div className="w-full max-w-3xl mx-auto py-16 px-6 animate-fade-in">
      <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-sm">
        <div className="border-b border-slate-100 pb-8 mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">{title}</h1>
          {lastUpdated && (
            <p className="text-slate-400 text-sm">Last updated: {lastUpdated}</p>
          )}
        </div>
        
        <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-6">
          {content}
        </div>
      </div>
    </div>
  );
};
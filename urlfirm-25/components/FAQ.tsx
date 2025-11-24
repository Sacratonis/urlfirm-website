import React from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export const FAQ: React.FC = () => {
  const faqs = [
    { 
      q: "How long do the links last?", 
      a: "Your links are stored permanently in your local browser storage for this demo version. In a production environment, they would typically last indefinitely or until you delete them." 
    },
    { 
      q: "Is URLFIRM free to use?", 
      a: "Yes, URLFIRM is completely free to use. You can shorten as many links as you need without any hidden costs." 
    },
    { 
      q: "Can I customize my short URL?", 
      a: "Absolutely! You can enter a custom alias when shortening your URL. If you don't provide one, our AI will generate a smart, memorable one for you." 
    },
    { 
      q: "How does the AI features work?", 
      a: "We use advanced AI models to analyze your destination URL. It reads the content to generate relevant categorization tags, a descriptive title, and a smart alias that makes sense to humans." 
    },
    {
      q: "Can I delete my links?",
      a: "Yes, you can delete any link you've created from your dashboard at any time. This will remove it from your list."
    }
  ];

  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <div className="w-full max-w-3xl mx-auto py-16 px-6 animate-fade-in">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center p-4 bg-white border border-slate-100 shadow-sm text-brand-600 rounded-2xl mb-6">
          <HelpCircle size={28} />
        </div>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Frequently Asked Questions</h2>
        <p className="text-lg text-slate-500 max-w-xl mx-auto font-light">Everything you need to know about URLFIRM and how it works.</p>
      </div>
      
      <div className="space-y-4">
        {faqs.map((item, i) => (
          <div 
            key={i} 
            className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${openIndex === i ? 'border-brand-200 shadow-lg shadow-brand-500/5' : 'border-slate-200/60 shadow-sm hover:border-brand-200'}`}
          >
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full px-8 py-6 text-left flex items-center justify-between focus:outline-none"
            >
              <span className={`text-lg font-bold transition-colors ${openIndex === i ? 'text-brand-700' : 'text-slate-800'}`}>
                {item.q}
              </span>
              {openIndex === i ? 
                <ChevronUp className="text-brand-500 transition-transform" /> : 
                <ChevronDown className="text-slate-400 transition-transform" />
              }
            </button>
            
            <div 
              className={`px-8 text-slate-600 leading-relaxed transition-all duration-300 ease-in-out overflow-hidden ${openIndex === i ? 'max-h-96 pb-8 opacity-100' : 'max-h-0 pb-0 opacity-0'}`}
            >
              {item.a}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
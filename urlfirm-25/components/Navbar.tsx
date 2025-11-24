import React, { useState } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: any) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // REPLACE THIS URL with your actual image URL (e.g., "/logo.png" or a hosted URL)
  const LOGO_URL = "https://placehold.co/100x100/0d9488/ffffff?text=UF";

  const handleNavigate = (view: string) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  const linkClass = (view: string) =>
    `relative px-5 py-2 text-sm font-medium transition-all duration-200 rounded-full cursor-pointer select-none ${
      currentView === view 
        ? 'text-brand-700 bg-brand-50 shadow-sm ring-1 ring-brand-100' 
        : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
    }`;

  const mobileLinkClass = (view: string) => 
    `flex items-center justify-between w-full p-4 rounded-xl transition-all ${
      currentView === view 
        ? 'bg-brand-50 text-brand-700 font-semibold' 
        : 'text-slate-600 hover:bg-slate-50'
    }`;

  return (
    <nav className="w-full py-4 px-4 md:px-6 flex justify-center relative z-50">
      <div className="w-full max-w-5xl flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group select-none z-50"
          onClick={() => handleNavigate('home')}
        >
          <div className="w-10 h-10 rounded-xl shadow-lg shadow-brand-500/20 group-hover:rotate-3 transition-all duration-300 ease-out overflow-hidden border border-white/20">
             <img 
              src={LOGO_URL} 
              alt="URLFIRM Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xl font-extrabold text-slate-900 tracking-tight">URL<span className="text-brand-600">FIRM</span></span>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center p-1.5 bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-full shadow-sm ring-1 ring-slate-100/50">
          <button onClick={() => handleNavigate('home')} className={linkClass('home')}>Home</button>
          <button onClick={() => handleNavigate('blog')} className={linkClass('blog')}>Blog</button>
          <button onClick={() => handleNavigate('faq')} className={linkClass('faq')}>FAQ</button>
          <button onClick={() => handleNavigate('contact')} className={linkClass('contact')}>Contact</button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden z-50">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-slate-200 text-slate-600 active:scale-95 transition-all shadow-sm"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="absolute top-0 left-0 w-full h-screen bg-white/95 backdrop-blur-xl z-40 flex flex-col pt-24 px-6 animate-fade-in md:hidden">
            <div className="flex flex-col gap-2">
              <button onClick={() => handleNavigate('home')} className={mobileLinkClass('home')}>
                Home <ChevronRight size={16} />
              </button>
              <button onClick={() => handleNavigate('blog')} className={mobileLinkClass('blog')}>
                Blog <ChevronRight size={16} />
              </button>
              <button onClick={() => handleNavigate('faq')} className={mobileLinkClass('faq')}>
                FAQ <ChevronRight size={16} />
              </button>
              <button onClick={() => handleNavigate('contact')} className={mobileLinkClass('contact')}>
                Contact <ChevronRight size={16} />
              </button>
            </div>
            
            <div className="mt-auto mb-12 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-slate-400 text-sm mb-2">Need help?</p>
              <a href="mailto:support@urlfirm.com" className="text-brand-600 font-semibold">support@urlfirm.com</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
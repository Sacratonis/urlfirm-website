import React from 'react';
import { Mail, MessageSquare, Send, MapPin } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="w-full max-w-5xl mx-auto py-16 px-6 animate-fade-in">
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center p-4 bg-white border border-slate-100 shadow-sm text-brand-600 rounded-2xl mb-6">
          <Mail size={28} />
        </div>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Get in Touch</h2>
        <p className="text-lg text-slate-500 max-w-xl mx-auto font-light">Have questions or suggestions? We'd love to hear from you.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Contact Info Cards */}
        <div className="md:col-span-1 space-y-5">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
            <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mb-4 group-hover:scale-110 transition-transform">
              <MessageSquare size={24} />
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-1">Chat Support</h3>
            <p className="text-slate-500 text-sm mb-4">Our team is here to help.</p>
            <span className="text-brand-600 font-semibold text-sm hover:underline cursor-pointer">support@urlfirm.com</span>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-4 group-hover:scale-110 transition-transform">
              <MapPin size={24} />
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-1">Office</h3>
            <p className="text-slate-500 text-sm mb-4">Come say hello.</p>
            <span className="text-slate-800 font-semibold text-sm">123 Web Avenue, Tech City</span>
          </div>
          
          <div className="bg-gradient-to-br from-brand-600 to-indigo-600 p-6 rounded-3xl text-white shadow-xl shadow-brand-500/20 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-bold text-xl mb-2">Pro Tip</h3>
              <p className="text-brand-100 text-sm leading-relaxed">
                Did you know you can customize your aliases? Try using descriptive words for better click-through rates!
              </p>
            </div>
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white rounded-full opacity-10 blur-2xl"></div>
          </div>
        </div>

        {/* Form */}
        <div className="md:col-span-2">
          <div className="bg-white/80 backdrop-blur-md rounded-[2rem] shadow-xl shadow-slate-200/50 border border-white/60 overflow-hidden h-full">
            <form className="p-8 md:p-10 space-y-5 h-full flex flex-col" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">First Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all text-slate-900 placeholder:text-slate-400" 
                    placeholder="Jane" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all text-slate-900 placeholder:text-slate-400" 
                    placeholder="Doe" 
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Email Address</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all text-slate-900 placeholder:text-slate-400" 
                  placeholder="jane@example.com" 
                />
              </div>
              
              <div className="space-y-2 flex-grow">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Message</label>
                <textarea 
                  className="w-full h-full min-h-[150px] px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all resize-none text-slate-900 placeholder:text-slate-400" 
                  placeholder="How can we help you today?"
                ></textarea>
              </div>

              <button className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 active:scale-[0.98] flex items-center justify-center gap-2 group text-lg mt-auto">
                Send Message
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
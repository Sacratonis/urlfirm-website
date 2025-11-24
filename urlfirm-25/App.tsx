import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LinkList } from './components/LinkList';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Blog } from './components/Blog';
import { LegalPage } from './components/LegalPage';
import { ShortLink } from './types';
import { getStoredLinks } from './services/storageService';

type ViewState = 'home' | 'faq' | 'contact' | 'blog' | 'about' | 'privacy' | 'terms' | 'cookies' | 'disclaimer';

const App: React.FC = () => {
  const [links, setLinks] = useState<ShortLink[]>([]);
  const [currentView, setCurrentView] = useState<ViewState>('home');

  useEffect(() => {
    setLinks(getStoredLinks());
  }, []);

  // SEO: Update Page Title and Description based on View
  useEffect(() => {
    window.scrollTo(0, 0);

    let title = "URLFIRM - Free Custom URL Shortener & Link Manager";
    let desc = "Shorten long URLs, track clicks, and optimize your social media marketing with URLFIRM's free AI-powered tools.";

    switch (currentView) {
      case 'home':
        title = "URLFIRM - Free Custom URL Shortener";
        break;
      case 'blog':
        title = "Digital Marketing Blog & SEO Tips | URLFIRM";
        desc = "Read the latest insights on digital marketing, SEO, and link management strategies from the URLFIRM team.";
        break;
      case 'faq':
        title = "Frequently Asked Questions | URLFIRM";
        desc = "Find answers to common questions about URLFIRM's free URL shortening service, safety features, and API.";
        break;
      case 'contact':
        title = "Contact Support | URLFIRM";
        desc = "Get in touch with the URLFIRM team for support, business inquiries, or feature suggestions.";
        break;
      case 'about':
        title = "About Us | URLFIRM";
        desc = "Learn about URLFIRM's mission to make the web smarter and safer with AI-powered link management.";
        break;
      case 'privacy':
        title = "Privacy Policy | URLFIRM";
        break;
      case 'terms':
        title = "Terms of Service | URLFIRM";
        break;
      case 'cookies':
        title = "Cookie Policy | URLFIRM";
        break;
      case 'disclaimer':
        title = "Disclaimer | URLFIRM";
        break;
    }

    document.title = title;

    // Update meta description if it exists
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', desc);
    }
  }, [currentView]);

  const handleLinksUpdated = (updatedLinks: ShortLink[]) => {
    setLinks(updatedLinks);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'faq':
        return <FAQ />;
      case 'contact':
        return <Contact />;
      case 'blog':
        return <Blog />;
      case 'about':
        return (
          <LegalPage 
            title="About Us" 
            content={
              <>
                <p className="text-lg text-slate-700 font-medium mb-4">We are URLFIRM, a team of digital enthusiasts dedicated to making the web more accessible, one link at a time.</p>
                <p>Founded in 2024, our mission is to simplify how people share information online. We believe that long, cumbersome URLs shouldn't stand in the way of clear communication. By leveraging cutting-edge AI technology, we're not just shortening links; we're making them smarter, safer, and more meaningful.</p>
                <p>Whether you're a digital marketer, a social media influencer, or just someone sharing a funny video with friends, URLFIRM provides the tools you need to track, manage, and optimize your links.</p>
              </>
            }
          />
        );
      case 'privacy':
        return (
          <LegalPage 
            title="Privacy Policy" 
            lastUpdated="October 25, 2024"
            content={
              <>
                <p>Your privacy is important to us. It is URLFIRM's policy to respect your privacy regarding any information we may collect from you across our website.</p>
                <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">Information We Collect</h3>
                <p>We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent. We also let you know why we’re collecting it and how it will be used.</p>
                <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">Log Data</h3>
                <p>When you visit our website, our servers may automatically log the standard data provided by your web browser. This data is considered "non-identifying information", as it does not personally identify you on its own.</p>
              </>
            }
          />
        );
      case 'terms':
        return (
          <LegalPage 
            title="Terms of Use" 
            lastUpdated="October 25, 2024"
            content={
              <>
                <p>By accessing URLFIRM, you agree to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.</p>
                <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">Use License</h3>
                <p>Permission is granted to temporarily download one copy of the materials (information or software) on URLFIRM's website for personal, non-commercial transitory viewing only.</p>
                <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">Disclaimer</h3>
                <p>The materials on URLFIRM's website are provided on an 'as is' basis. URLFIRM makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
              </>
            }
          />
        );
      case 'cookies':
        return (
          <LegalPage 
            title="Cookie Policy" 
            lastUpdated="October 25, 2024"
            content={
              <>
                <p>We use cookies to help improve your experience of our website. This cookie policy is part of URLFIRM's privacy policy, and covers the use of cookies between your device and our site.</p>
                <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">What is a cookie?</h3>
                <p>A cookie is a small piece of data that a website stores on your device when you visit, typically containing information about the website itself, a unique identifier that allows the site to recognize your web browser when you return, additional data that serves the purpose of the cookie, and the lifespan of the cookie itself.</p>
                <p>We use cookies to enable certain functions (like session management), track usage analytics, and store your preferences.</p>
              </>
            }
          />
        );
      case 'disclaimer':
        return (
          <LegalPage 
            title="Disclaimer" 
            lastUpdated="October 25, 2024"
            content={
              <>
                <p>The information provided by URLFIRM ("we," "us," or "our") on our website is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.</p>
                <p>Under no circumstance shall we have any liability to you for any loss or damage of any kind incurred as a result of the use of the site or reliance on any information provided on the site. Your use of the site and your reliance on any information on the site is solely at your own risk.</p>
              </>
            }
          />
        );
      default:
        return (
          <div className="flex flex-col items-center w-full animate-fade-in relative z-10">
            <Hero onLinkCreated={handleLinksUpdated} />
            <div className="w-full max-w-5xl mx-auto px-4 pb-24">
              <LinkList 
                links={links} 
                onLinksUpdated={handleLinksUpdated} 
              />
            </div>
          </div>
        );
    }
  };

  const footerLinkClass = "text-slate-500 hover:text-brand-600 transition-colors text-sm cursor-pointer";

  return (
    <div className="min-h-screen relative bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Background Elements */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-100/50 via-transparent to-transparent pointer-events-none" />
      <div className="fixed inset-0 bg-grid-pattern opacity-[0.15] pointer-events-none" />
      
      <Navbar currentView={currentView} onNavigate={setCurrentView} />
      
      <main className="flex-grow w-full relative z-10 flex flex-col">
        {renderContent()}
      </main>

      <footer className="bg-white/80 backdrop-blur-md border-t border-slate-200 relative z-10 mt-auto">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div 
                className="flex items-center gap-2 text-slate-900 font-bold text-xl mb-4 cursor-pointer"
                onClick={() => setCurrentView('home')}
              >
                URL<span className="text-brand-600">FIRM</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Making the web shorter, smarter, and safer for everyone. Join thousands of users who trust URLFIRM for their link management.
              </p>
            </div>
            
            <div className="col-span-1">
              <h4 className="font-bold text-slate-900 mb-4">Company</h4>
              <ul className="space-y-2">
                <li><button onClick={() => setCurrentView('about')} className={footerLinkClass}>About Us</button></li>
                <li><button onClick={() => setCurrentView('blog')} className={footerLinkClass}>Blog</button></li>
                <li><button onClick={() => setCurrentView('contact')} className={footerLinkClass}>Contact Us</button></li>
              </ul>
            </div>

            <div className="col-span-1">
              <h4 className="font-bold text-slate-900 mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><button onClick={() => setCurrentView('privacy')} className={footerLinkClass}>Privacy Policy</button></li>
                <li><button onClick={() => setCurrentView('terms')} className={footerLinkClass}>Terms of Use</button></li>
                <li><button onClick={() => setCurrentView('cookies')} className={footerLinkClass}>Cookie Policy</button></li>
                <li><button onClick={() => setCurrentView('disclaimer')} className={footerLinkClass}>Disclaimer</button></li>
              </ul>
            </div>

            <div className="col-span-1">
              <h4 className="font-bold text-slate-900 mb-4">Stay Connected</h4>
              <p className="text-slate-500 text-sm mb-4">Subscribe to our newsletter for the latest updates.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Email address" className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-brand-500 w-full" />
                <button className="bg-slate-900 text-white px-3 py-2 rounded-lg text-sm font-bold hover:bg-slate-800">Join</button>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 text-xs">© {new Date().getFullYear()} URLFIRM. All rights reserved.</p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 hover:bg-brand-50 hover:text-brand-600 transition-colors cursor-pointer">
                <span className="sr-only">Twitter</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
              </div>
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 hover:bg-brand-50 hover:text-brand-600 transition-colors cursor-pointer">
                <span className="sr-only">GitHub</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
import React, { useState } from 'react';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';

export const Blog: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(6);

  const posts = [
    {
      id: 1,
      title: "The Psychology of Short Links: Why They Click",
      excerpt: "Understanding user behavior is key to digital marketing. Learn how concise URLs improve click-through rates and trust.",
      date: "Oct 24, 2024",
      category: "Marketing",
      readTime: "5 min read",
      image: "bg-gradient-to-br from-blue-500 to-purple-600"
    },
    {
      id: 2,
      title: "Generative AI: Beyond Text and Images",
      excerpt: "Exploring how the latest LLMs like Gemini are transforming utility tools, from code generation to intelligent data analysis.",
      date: "Oct 22, 2024",
      category: "Artificial Intelligence",
      readTime: "6 min read",
      image: "bg-gradient-to-br from-violet-600 to-indigo-600"
    },
    {
      id: 3,
      title: "Mastering Link Analytics for Better ROI",
      excerpt: "Data is power. Discover how to interpret your link tracking data to optimize your campaigns and reach your target audience effectively.",
      date: "Oct 18, 2024",
      category: "Analytics",
      readTime: "7 min read",
      image: "bg-gradient-to-br from-emerald-400 to-teal-600"
    },
    {
      id: 4,
      title: "Smart Algorithms for Link Safety",
      excerpt: "How neural networks are being trained to detect phishing patterns and malicious URLs in milliseconds.",
      date: "Oct 15, 2024",
      category: "AI Safety",
      readTime: "5 min read",
      image: "bg-gradient-to-br from-red-500 to-orange-500"
    },
    {
      id: 5,
      title: "Brand Identity in the Digital Age",
      excerpt: "Your link is often the first interaction a user has with your brand. Make it count with custom aliases and branded domains.",
      date: "Oct 10, 2024",
      category: "Branding",
      readTime: "4 min read",
      image: "bg-gradient-to-br from-orange-400 to-pink-500"
    },
    {
      id: 6,
      title: "The Rise of Edge Computing",
      excerpt: "Why processing data closer to the source is the next big leap for web performance and reduced latency.",
      date: "Oct 05, 2024",
      category: "Technology",
      readTime: "8 min read",
      image: "bg-gradient-to-br from-cyan-500 to-blue-500"
    },
    {
      id: 7,
      title: "Automation Workflows 101",
      excerpt: "Leveraging API-first tools to build seamless automated pipelines for your business link management.",
      date: "Oct 01, 2024",
      category: "Productivity",
      readTime: "6 min read",
      image: "bg-gradient-to-br from-emerald-500 to-green-600"
    },
    {
      id: 8,
      title: "Security First: Safe Browsing Practices",
      excerpt: "How URLFIRM protects users from malicious links and ensures a safe browsing experience for everyone.",
      date: "Sep 28, 2024",
      category: "Security",
      readTime: "3 min read",
      image: "bg-gradient-to-br from-slate-700 to-slate-900"
    },
    {
      id: 9,
      title: "SEO Secrets: Do Short Links Hurt Your Rankings?",
      excerpt: "Debunking common myths about URL shortening and search engine optimization. Learn how to use 301 redirects effectively.",
      date: "Sep 25, 2024",
      category: "SEO",
      readTime: "6 min read",
      image: "bg-gradient-to-br from-yellow-400 to-orange-500"
    },
    {
      id: 10,
      title: "Maximizing Social Media Traffic with Smart URLs",
      excerpt: "Optimize your bio links and post URLs to drive more engagement on platforms like Instagram, Twitter, and LinkedIn.",
      date: "Sep 22, 2024",
      category: "Social Media",
      readTime: "5 min read",
      image: "bg-gradient-to-br from-pink-500 to-rose-500"
    },
    {
      id: 11,
      title: "The Anatomy of a Click-Worthy Link",
      excerpt: "What makes a user click? We analyze the structure, length, and keyword relevance of high-performing short links.",
      date: "Sep 18, 2024",
      category: "User Experience",
      readTime: "4 min read",
      image: "bg-gradient-to-br from-teal-400 to-cyan-500"
    },
    {
      id: 12,
      title: "Link Management for Enterprise: Scaling Securely",
      excerpt: "Large organizations face unique challenges. Discover strategies for managing thousands of branded links across multiple teams.",
      date: "Sep 15, 2024",
      category: "Enterprise",
      readTime: "8 min read",
      image: "bg-gradient-to-br from-slate-600 to-gray-700"
    },
    {
      id: 13,
      title: "QR Codes and Short Links: A Powerful Duo",
      excerpt: "Bridging the physical and digital worlds. How to combine QR codes with dynamic short URLs for trackable offline campaigns.",
      date: "Sep 10, 2024",
      category: "O2O Marketing",
      readTime: "5 min read",
      image: "bg-gradient-to-br from-indigo-500 to-purple-500"
    },
    {
      id: 14,
      title: "Affiliate Marketing 101: Tracking Your Success",
      excerpt: "Essential tips for affiliate marketers to cloak links, track conversions, and analyze performance without technical headaches.",
      date: "Sep 05, 2024",
      category: "Affiliate",
      readTime: "7 min read",
      image: "bg-gradient-to-br from-green-500 to-emerald-600"
    },
    {
      id: 15,
      title: "UTM Parameters Explained: A Beginner's Guide",
      excerpt: "Stop guessing where your traffic comes from. Learn how to construct and use UTM parameters with your short links.",
      date: "Sep 01, 2024",
      category: "Analytics",
      readTime: "9 min read",
      image: "bg-gradient-to-br from-blue-600 to-blue-800"
    },
    {
      id: 16,
      title: "Protecting Your Brand Reputation with Branded Links",
      excerpt: "Why generic shorteners might be hurting your brand trust and how custom domains can solve the problem.",
      date: "Aug 28, 2024",
      category: "Branding",
      readTime: "5 min read",
      image: "bg-gradient-to-br from-violet-500 to-fuchsia-600"
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto py-16 px-6 animate-fade-in">
      <div className="text-center mb-16">
        <span className="text-brand-600 font-bold tracking-wider uppercase text-xs mb-3 block">From the Editor</span>
        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Latest Insights</h2>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
          Tips, trends, and strategies to help you manage your digital presence and grow your audience.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 md:gap-10">
        {posts.slice(0, visibleCount).map((post) => (
          <article key={post.id} className="group bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-brand-500/5 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full cursor-pointer">
            <div className={`h-48 w-full ${post.image} relative overflow-hidden`}>
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-xs font-bold text-slate-800 shadow-sm">
                  <Tag size={12} className="mr-1.5 text-brand-600" />
                  {post.category}
                </span>
              </div>
            </div>
            
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex items-center gap-4 text-xs font-medium text-slate-400 mb-4">
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={14} />
                  {post.readTime}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-brand-600 transition-colors">
                {post.title}
              </h3>
              
              <p className="text-slate-500 leading-relaxed mb-6 flex-grow">
                {post.excerpt}
              </p>
              
              <div className="flex items-center text-brand-600 font-bold text-sm group/btn">
                Read Article 
                <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </div>
            </div>
          </article>
        ))}
      </div>
      
      {visibleCount < posts.length && (
        <div className="mt-16 text-center">
          <button 
            onClick={() => setVisibleCount(posts.length)}
            className="px-8 py-3 rounded-full border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            View All Articles
          </button>
        </div>
      )}
    </div>
  );
};
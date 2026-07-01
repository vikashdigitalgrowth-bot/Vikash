import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, BookOpen, Calendar, Clock, User, ChevronRight, Share2, MessageSquare } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  date: string;
  readTime: string;
  category: "Technology" | "Digital Marketing";
  author: string;
}

export default function Blogs({ onNavigate }: { onNavigate: (path: string) => void }) {
  useEffect(() => {
    document.title = "Insights & Digital Growth Blogs | Alphaedges Coimbatore";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Explore professional insights, actionable marketing tutorials, and tech-stack blueprints written by enterprise engineers and performance marketers at Alphaedges Coimbatore."
      );
    }
    window.scrollTo(0, 0);
  }, []);

  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeCategory, setActiveCategory] = useState<"All" | "Technology" | "Digital Marketing">("All");

  const posts: BlogPost[] = [
    {
      id: "core-web-vitals-roi",
      title: "Why Hand-Coded React Beats Heavy Page Builders For Coimbatore B2B Lead Acquisition",
      excerpt: "Uncover how milliseconds of rendering delay on mobile grids directly suppress your marketing conversion rates and what you can do about it.",
      date: "June 28, 2026",
      readTime: "6 min read",
      category: "Technology",
      author: "Vignesh Kumar, Senior Web Architect",
      content: [
        "In the competitive business landscape of Coimbatore, digital speed is no longer just a luxury—it is the difference between capturing a hot inbound corporate lead or watching them bounce to a competitor. Traditional heavy website setups rely on monolithic page builders (such as WordPress, Elementor, or bloated themes). These tools inject thousands of lines of redundant CSS, nested wrapper divs, and unoptimized script blocks.",
        "When an enterprise buyer visits your site from a mobile network, these rendering delays trigger a high Bounce Rate. Google's Search algorithm measures these behaviors through metrics called Core Web Vitals—specifically Largest Contentful Paint (LCP) and Cumulative Layout Shift (CLS). If your page takes more than 2.5 seconds to become fully interactive, your Rank Math index score plummets, and your local map visibility decays.",
        "By migrating your primary marketing site to a hand-coded React framework compiled with Vite and styled with native utility classes like Tailwind CSS, you strip away 95% of the payload. The outcome? A lightning-fast, hand-shake load speed of under 1 second (0.8s LCP average). Fast site loading triggers a critical cognitive response in prospects: it conveys unshakeable engineering competence and professional authority. More importantly, it keeps the sales funnel completely frictionless."
      ]
    },
    {
      id: "technical-seo-local-pack",
      title: "Dominating the Coimbatore Local 3-Pack: A Technical SEO Blueprint for 2026",
      excerpt: "A tactical look at how structured JSON-LD schemas, local citation velocities, and clean semantic titles establish absolute local search authority.",
      date: "June 22, 2026",
      readTime: "8 min read",
      category: "Digital Marketing",
      author: "Prasanna Raj, SEO & Campaign Director",
      content: [
        "Local SEO in Coimbatore has evolved past basic keyword stuffing. Today, local intent queries (like 'best IT and Digital Marketing Agency in Coimbatore') are governed heavily by Google's Local Map Pack. To capture these high-value commercial searches, your business needs a unified technical SEO blueprint that matches Rank Math standards of excellence.",
        "First, you must establish an unshakeable local schema structure using JSON-LD script blocks in your document head. This tells crawler bots exactly where your headquarters is located, your precise coordinates (such as Sivasakthi Colony, Ganapathy, Coimbatore), contact voice nodes, and exact operating hours. This structured graph eliminates semantic ambiguity.",
        "Second, consistency is king. Your Name, Address, and Phone number (NAP) details must remain 100% uniform across premium local citation networks. When Google's algorithms detect active, consistent mentions of 'Alphaedges' with the phone voice line '084897 31290', your domain authority increases. Combine this technical schema with high-velocity, scroll-stopping user interaction, and you build a self-sustaining local pipeline."
      ]
    },
    {
      id: "custom-saas-enterprise",
      title: "Building Custom SaaS Dashboards: Replacing Legacy Spreadsheets with React Portals",
      excerpt: "How Coimbatore-based manufacturing and educational enterprises are saving thousands of hours by creating custom secure B2B cloud portals.",
      date: "June 15, 2026",
      readTime: "7 min read",
      category: "Technology",
      author: "Nithya Sree, Lead Software Engineer",
      content: [
        "Coimbatore is famously known as the pump city and a major hub for engineering, textiles, and education. Yet, many local industrial operations are still managed using massive, error-prone Microsoft Excel spreadsheets or legacy, slow internal systems. This creates a severe administrative bottleneck that impedes growth.",
        "Developing custom web applications or dedicated client portals resolves this. A custom B2B web application allows you to connect multiple operational hubs into a single real-time dashboard. Field sales teams can dispatch orders, plant managers can update inventory levels, and corporate buyers can access automated digital invoices securely.",
        "By utilizing modern tech stacks—such as a fast React frontend, Express API routes, and a reliable Postgres database—you gain complete ownership of your business logic. Custom systems operate with absolute agility, zero monthly license friction, and have biometric-ready secure user authentication. Replacing spreadsheet clutter with hand-coded cloud portals can boost operational dispatch speeds by up to 40%."
      ]
    },
    {
      id: "whatsapp-marketing-automations",
      title: "Bypassing the Email Filter: Building High-Converting Automated WhatsApp Conversational Flows",
      excerpt: "Explore the official WhatsApp Cloud API integration to achieve a 98% read-rate on transactional alerts, lead qualification, and customer surveys.",
      date: "June 10, 2026",
      readTime: "5 min read",
      category: "Digital Marketing",
      author: "Arun Prakash, Growth Campaign Architect",
      content: [
        "While email marketing continues to be a staple for professional nurturing, its average open rates struggle around 20-25% due to aggressive spam filters and visual inbox noise. For immediate transactional alerts, dispatch updates, and quick customer bookings, enterprises need an instant-delivery channel.",
        "Enter the official WhatsApp Cloud API. WhatsApp holds an unshakeable 98% message read-rate, with over 80% of messages being read within the first 5 minutes of delivery. By integrating official automated WhatsApp chatbot flows into your lead capture system, you engage clients directly where they already communicate.",
        "Our growth engineering teams construct interactive template messages that prompt immediate responses (such as 'Schedule Demo' or 'Get Custom Quote'). This allows you to qualify leads 24/7 without human overhead, pipeline verified contact phone records into your CRM, and instantly deliver secure PDF proposals directly inside active chat threads."
      ]
    }
  ];

  const filteredPosts = activeCategory === "All" 
    ? posts 
    : posts.filter(p => p.category === activeCategory);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-[#FBFBFD] min-h-screen pt-24 pb-20 text-left"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Back navigation */}
        <button 
          onClick={() => onNavigate("/")}
          className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-500 hover:text-[#D97706] mb-8 transition-colors group cursor-pointer focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to Home</span>
        </button>

        {/* Section Header */}
        <div className="border-l-4 border-[#FBBF24] pl-6 mb-12">
          <span className="text-[10px] font-mono tracking-widest text-[#D97706] uppercase font-bold">
            ALPHAEDGES INSIGHTS & KNOWLEDGE
          </span>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter mt-2 leading-none">
            Corporate Blogs & Research
          </h1>
          <p className="text-gray-500 text-sm mt-3 max-w-2xl">
            Actionable strategies, deep software engineering blueprints, and high-impact digital marketing analytics written by our active project leads in Coimbatore.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex gap-3 mb-10 border-b border-gray-100 pb-4">
          {(["All", "Technology", "Digital Marketing"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono font-bold uppercase transition-all tracking-wider border cursor-pointer focus:outline-none ${
                activeCategory === cat 
                  ? "bg-[#111827] text-[#FBBF24] border-[#111827] shadow-sm" 
                  : "bg-white text-gray-500 border-gray-200 hover:text-gray-900 hover:border-gray-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => (
            <motion.article 
              key={post.id}
              layoutId={`post-container-${post.id}`}
              onClick={() => setSelectedPost(post)}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white border border-gray-100 rounded-xl p-6 sm:p-8 hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4 text-[10px] font-mono uppercase tracking-wider text-gray-400">
                  <span className="px-2 py-0.5 bg-amber-50 text-[#D97706] rounded border border-amber-100 font-extrabold">{post.category}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 tracking-tight mb-3 line-clamp-2 hover:text-[#D97706] transition-colors font-sans">
                  {post.title}
                </h3>
                
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-gray-50 pt-4 text-xs font-mono font-bold text-[#111827] group">
                <span className="flex items-center gap-1 text-gray-500 font-sans font-normal text-[11px]"><User className="w-3.5 h-3.5 text-amber-500" /> {post.author.split(",")[0]}</span>
                <span className="flex items-center gap-1 group-hover:text-[#D97706] transition-colors uppercase text-[10px] tracking-wider">
                  Read Article <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Article Reader Modal */}
        <AnimatePresence>
          {selectedPost && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
              onClick={() => setSelectedPost(null)}
            >
              <motion.div 
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 350 }}
                className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[85vh] overflow-y-auto custom-scrollbar"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header Cover */}
                <div className="p-6 sm:p-8 md:p-10 border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur-md z-10 flex justify-between items-start gap-4">
                  <div>
                    <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                      <span className="px-2 py-0.5 bg-amber-50 text-[#D97706] rounded border border-amber-100 font-extrabold">{selectedPost.category}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {selectedPost.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {selectedPost.readTime}</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight leading-tight font-sans text-left">
                      {selectedPost.title}
                    </h2>
                  </div>
                  <button 
                    onClick={() => setSelectedPost(null)}
                    className="p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-black transition-colors focus:outline-none cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Article Content */}
                <div className="p-6 sm:p-8 md:p-10 text-left space-y-6">
                  {selectedPost.content.map((paragraph, index) => (
                    <p key={index} className="text-gray-700 text-sm sm:text-base leading-relaxed">
                      {paragraph}
                    </p>
                  ))}

                  {/* Author Signature & CTA */}
                  <div className="mt-12 p-6 rounded-lg bg-gray-50 border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-amber-100 text-[#D97706] flex items-center justify-center font-bold font-mono">
                        {selectedPost.author.charAt(0)}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-900">{selectedPost.author.split(",")[0]}</div>
                        <div className="text-[10px] text-gray-500 font-mono">{selectedPost.author.split(",")[1]}</div>
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        setSelectedPost(null);
                        onNavigate("/#contact");
                      }}
                      className="px-4 py-2 rounded bg-[#111827] text-[#FBBF24] hover:bg-[#F59E0B] hover:text-gray-900 text-[10px] font-mono font-bold uppercase tracking-wider transition-all shadow-sm"
                    >
                      Schedule Consultation
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
}

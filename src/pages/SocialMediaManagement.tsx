import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Calendar, Palette, Users, Sparkles, Plus, Minus } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

export default function SocialMediaManagement({ onNavigate }: { onNavigate: (path: string) => void }) {
  useEffect(() => {
    document.title = "Social Media Management Agency in Coimbatore | Alphaedges";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Build your digital community. Alphaedges is a corporate social media management agency in Coimbatore delivering high-end visual design and strategic content."
      );
    }
    window.scrollTo(0, 0);
  }, []);

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      q: "Which social media platforms do you manage?",
      a: "We actively formulate strategies and manage brands on LinkedIn, Instagram, Facebook, and X (formerly Twitter) to drive enterprise-level reach."
    },
    {
      q: "Do you handle original graphic design and video assets?",
      a: "Yes. Our visual design studio plans and creates bespoke high-resolution graphics, custom typography templates, and optimized vertical video reels."
    }
  ];

  const capabilities = [
    {
      title: "Strategic Content Calendars",
      desc: "Data-backed posting schedules across LinkedIn, Instagram, and X.",
      icon: Calendar
    },
    {
      title: "High-End Visual Identity",
      desc: "Premium graphic design and video production that separates your brand from competitors.",
      icon: Palette
    },
    {
      title: "Community Management",
      desc: "Active audience engagement to foster corporate loyalty and instant customer support.",
      icon: Users
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white min-h-screen pt-24 pb-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Navigation Breadcrumb */}
        <button 
          onClick={() => onNavigate("/")}
          className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-500 hover:text-[#D97706] mb-8 transition-colors group cursor-pointer focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to Home</span>
        </button>

        {/* Hero Header */}
        <div className="border-l-4 border-[#FBBF24] pl-6 mb-12">
          <span className="text-[10px] font-mono tracking-widest text-[#D97706] uppercase font-bold">
            DIGITAL MARKETING SILO // SOCIAL MEDIA MANAGEMENT
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tighter mt-2 leading-none">
            Social Media Management Agency in Coimbatore
          </h1>
          <h2 className="text-xl sm:text-2xl font-sans text-gray-600 mt-4 font-light tracking-tight leading-relaxed">
            Strategic Content. Premium Brand Positioning.
          </h2>
        </div>

        {/* Hero Body Text */}
        <div className="bg-[#FFFDF5] border border-amber-100 rounded-lg p-6 mb-12 text-sm text-gray-700 leading-relaxed shadow-sm">
          Your digital presence must reflect the quality of your corporate operations. Alphaedges operates as a high-end social media management agency in Coimbatore, replacing generic posts with strategic, visually striking content that builds trust, engages stakeholders, and drives qualified traffic back to your digital engine.
        </div>

        {/* Capabilities Grid */}
        <div className="mb-16">
          <div className="border-b border-amber-100 pb-4 mb-8">
            <h2 className="text-xl font-mono tracking-wider text-gray-900 font-bold uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#FBBF24] rounded-full"></span>
              Corporate Social Media Services
            </h2>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {capabilities.map((cap, idx) => {
              const IconComp = cap.icon;
              return (
                <motion.div 
                  key={idx} 
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
                  }}
                  className="p-6 border border-gray-100 rounded-lg bg-white shadow-sm hover:border-amber-200 hover:shadow transition-all group"
                >
                  <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center mb-4 border border-amber-100 group-hover:bg-[#FBBF24] group-hover:border-[#FBBF24] transition-all">
                    <IconComp className="w-5 h-5 text-[#D97706] group-hover:text-gray-900 transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 font-sans">{cap.title}</h3>
                  <p className="text-xs text-gray-600 mt-2 leading-relaxed">{cap.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* FAQs */}
        <div className="mb-16">
          <div className="border-b border-amber-100 pb-4 mb-8">
            <h2 className="text-xl font-mono tracking-wider text-gray-900 font-bold uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#FBBF24] rounded-full"></span>
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-gray-100 rounded-lg overflow-hidden bg-white shadow-sm">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-sm font-bold text-gray-900 bg-white hover:bg-amber-50/30 transition-colors focus:outline-none cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? (
                    <Minus className="w-4 h-4 text-[#D97706]" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#D97706]" />
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 border-t border-gray-50 bg-[#FCFBF7] text-xs text-gray-700 leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="bg-[#111827] text-white rounded-xl p-8 text-center space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#FFF_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          <div className="relative z-10 space-y-3">
            <h3 className="text-xl font-bold font-sans">Eager to lift your digital aesthetic?</h3>
            <p className="text-xs text-gray-400 max-w-lg mx-auto">
              Our growth sprint replaces generic static templates with data-backed content loops engineered for maximum engagement.
            </p>
          </div>
          <button
            onClick={() => onNavigate("/#contact")}
            className="relative z-10 px-8 py-3.5 rounded bg-[#FBBF24] hover:bg-[#F59E0B] text-gray-900 text-xs font-mono font-bold tracking-widest uppercase transition-colors inline-block cursor-pointer"
          >
            Initiate Project Inquiry
          </button>
        </div>

      </div>
    </motion.div>
  );
}

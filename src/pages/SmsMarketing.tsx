import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, MessageSquare, Send, Zap, Plus, Minus } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

export default function SmsMarketing({ onNavigate }: { onNavigate: (path: string) => void }) {
  useEffect(() => {
    document.title = "SMS Marketing Services Coimbatore | Enterprise Text Automation";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Achieve 98% open rates. Alphaedges deploys high-volume, compliant SMS marketing services in Coimbatore for instant lead engagement."
      );
    }
    window.scrollTo(0, 0);
  }, []);

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      q: "Is SMS marketing compliant with DLT and local regulations in India?",
      a: "Yes. We strictly manage local DLT registrations, sender header approvals, and templates through authorized gateways to maintain 100% compliance with TRAI regulations."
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
            DIGITAL MARKETING SILO // SMS MARKETING
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tighter mt-2 leading-none">
            Enterprise SMS Marketing Services in Coimbatore
          </h1>
        </div>

        {/* Hero Body Text */}
        <div className="bg-[#FFFDF5] border border-amber-100 rounded-lg p-6 mb-12 text-sm text-gray-700 leading-relaxed shadow-sm">
          Cut through the digital noise with 98% open rates. We deploy compliant, highly targeted SMS marketing campaigns for flash sales, logistical updates, and urgent B2B communications, seamlessly integrated into your CRM for unified tracking.
        </div>

        {/* Capabilities Grid */}
        <div className="mb-16">
          <div className="border-b border-amber-100 pb-4 mb-8">
            <h2 className="text-xl font-mono tracking-wider text-gray-900 font-bold uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#FBBF24] rounded-full"></span>
              Core Features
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
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              className="p-6 border border-gray-100 rounded-lg bg-white shadow-sm hover:border-amber-200 hover:shadow transition-all group"
            >
              <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center mb-4 border border-amber-100 group-hover:bg-[#FBBF24] group-hover:border-[#FBBF24] transition-all">
                <Send className="w-5 h-5 text-[#D97706] group-hover:text-gray-900 transition-colors" />
              </div>
              <h3 className="text-base font-bold text-gray-900 font-sans">High-Volume Gateway</h3>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">Broadcast thousands of personalized messages instantly with near-100% delivery guarantees.</p>
            </motion.div>

            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              className="p-6 border border-gray-100 rounded-lg bg-white shadow-sm hover:border-amber-200 hover:shadow transition-all group"
            >
              <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center mb-4 border border-amber-100 group-hover:bg-[#FBBF24] group-hover:border-[#FBBF24] transition-all">
                <Zap className="w-5 h-5 text-[#D97706] group-hover:text-gray-900 transition-colors" />
              </div>
              <h3 className="text-base font-bold text-gray-900 font-sans">Transactional Alerts</h3>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">Automate shipping, booking, or billing triggers dynamically via secure REST API hooks.</p>
            </motion.div>

            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              className="p-6 border border-gray-100 rounded-lg bg-white shadow-sm hover:border-amber-200 hover:shadow transition-all group"
            >
              <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center mb-4 border border-amber-100 group-hover:bg-[#FBBF24] group-hover:border-[#FBBF24] transition-all">
                <MessageSquare className="w-5 h-5 text-[#D97706] group-hover:text-gray-900 transition-colors" />
              </div>
              <h3 className="text-base font-bold text-gray-900 font-sans">Compliant Flows</h3>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">Full DLT support ensuring template validations, opt-out compliance, and premium sender IDs.</p>
            </motion.div>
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
            <h3 className="text-xl font-bold font-sans">Need compliant high-volume text dispatch?</h3>
            <p className="text-xs text-gray-400 max-w-lg mx-auto">
              We manage DLT template registrations and integrate premium SMS APIs directly into your operational systems.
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

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, BookOpen } from "lucide-react";

export default function TermsOfService({ onNavigate }: { onNavigate: (path: string) => void }) {
  useEffect(() => {
    document.title = "Terms of Service | Alphaedges";
    window.scrollTo(0, 0);
  }, []);

  const [activeSection, setActiveSection] = useState("acceptance");

  const sections = [
    { id: "acceptance", title: "1. Acceptance of Terms" },
    { id: "services", title: "2. Services & Delivery" },
    { id: "conduct", title: "3. User Conduct" },
    { id: "liability", title: "4. Liability Limits" },
    { id: "jurisdiction", title: "5. Jurisdiction" }
  ];

  const handleScroll = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white min-h-screen pt-24 pb-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Navigation Breadcrumb */}
        <button 
          onClick={() => onNavigate("/")}
          className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-500 hover:text-[#D97706] mb-8 transition-colors group cursor-pointer focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to Home</span>
        </button>

        {/* Header */}
        <div className="border-l-4 border-[#FBBF24] pl-6 mb-12">
          <span className="text-[10px] font-mono tracking-widest text-[#D97706] uppercase font-bold">
            ALPHAEDGES LEGAL INFORMATION
          </span>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter mt-2 leading-none">
            Terms of Service
          </h1>
          <p className="text-gray-500 text-xs mt-2 font-mono">
            LAST MODIFIED: JUNE 30, 2026
          </p>
        </div>

        {/* Content Structure with Elegant Legal Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
          
          {/* Legal Sidebar */}
          <div className="lg:col-span-1 sticky top-28 bg-amber-50/45 p-6 rounded-lg border border-amber-100 hidden lg:block">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-900 mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#D97706]" />
              Terms Nav
            </h4>
            <ul className="space-y-3 text-xs font-mono">
              {sections.map((sec) => (
                <li key={sec.id}>
                  <button
                    onClick={() => handleScroll(sec.id)}
                    className={`text-left w-full transition-colors cursor-pointer focus:outline-none ${
                      activeSection === sec.id ? "text-[#D97706] font-bold" : "text-gray-500 hover:text-black"
                    }`}
                  >
                    {sec.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal text panels */}
          <div className="lg:col-span-3 space-y-12 text-sm text-gray-700 leading-relaxed text-left">
            
            <section id="acceptance" className="space-y-4 scroll-mt-28">
              <h2 className="text-xl font-bold font-sans text-gray-900 border-b border-gray-100 pb-2">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing this website or engaging our integrated software and digital marketing services, you agree to comply with and be bound by these Terms of Service. If you disagree with any segment of these clauses, you must suspend site use immediately.
              </p>
            </section>

            <section id="services" className="space-y-4 scroll-mt-28">
              <h2 className="text-xl font-bold font-sans text-gray-900 border-b border-gray-100 pb-2">
                2. Professional Services & Delivery
              </h2>
              <p>
                Alphaedges operates as an integrated technology and campaign delivery agency. Specific development sprint timelines, deliverables, marketing milestones, and payment terms are governed by distinct Service Level Agreements (SLAs) signed individually by each client.
              </p>
              <p>
                We reserve the right to modify or adjust our available software silos, analytics dashboards, and support tiers to match evolving technical environments and cloud platform compliance policies.
              </p>
            </section>

            <section id="conduct" className="space-y-4 scroll-mt-28">
              <h2 className="text-xl font-bold font-sans text-gray-900 border-b border-gray-100 pb-2">
                3. User Conduct
              </h2>
              <p>
                Users agree not to disrupt our server structures, deploy automated scraping scripts, inject malicious software packages, or attempt to bypass secure API loops on coimbatore.alphaedges.com.
              </p>
            </section>

            <section id="liability" className="space-y-4 scroll-mt-28">
              <h2 className="text-xl font-bold font-sans text-gray-900 border-b border-gray-100 pb-2">
                4. Liability Limits
              </h2>
              <p>
                Alphaedges provides software frameworks, SEO architectures, and automated campaign structures. While we strive for extreme precision, Alphaedges, its directors, and employees are not liable for direct or indirect system downtimes, search algorithm updates, database losses, or sales conversions unless explicitly addressed in a signed SLA.
              </p>
            </section>

            <section id="jurisdiction" className="space-y-4 scroll-mt-28">
              <h2 className="text-xl font-bold font-sans text-gray-900 border-b border-gray-100 pb-2">
                5. Governing Law & Jurisdiction
              </h2>
              <p>
                These Terms of Service are governed by and construed in accordance with the laws of India. Any disputes arising from these conditions shall be subject to the exclusive jurisdiction of the competent courts in Coimbatore, Tamil Nadu, India.
              </p>
            </section>

          </div>

        </div>

      </div>
    </motion.div>
  );
}

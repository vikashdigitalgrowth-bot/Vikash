import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Shield } from "lucide-react";

export default function PrivacyPolicy({ onNavigate }: { onNavigate: (path: string) => void }) {
  useEffect(() => {
    document.title = "Corporate Privacy Policy | Alphaedges";
    window.scrollTo(0, 0);
  }, []);

  const [activeSection, setActiveSection] = useState("collection");

  const sections = [
    { id: "collection", title: "1. Data Collection" },
    { id: "usage", title: "2. Information Usage" },
    { id: "protection", title: "3. Data Protection" },
    { id: "cookies", title: "4. Cookie Policies" },
    { id: "contact", title: "5. Contact Details" }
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
            Corporate Privacy Policy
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
              <Shield className="w-4 h-4 text-[#D97706]" />
              Policy Nav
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
            
            <section id="collection" className="space-y-4 scroll-mt-28">
              <h2 className="text-xl font-bold font-sans text-gray-900 border-b border-gray-100 pb-2">
                1. Information We Collect
              </h2>
              <p>
                We collect information you provide directly to us, such as when you fill out our contact consultation forms, request support services, or communicate with us directly. This information may include your name, company name, phone number, email address, and service preferences.
              </p>
              <p>
                Additionally, we automatically collect certain technical telemetry details, such as IP addresses, browser types, referral links, and pages visited, to improve site speed and client navigation experiences.
              </p>
            </section>

            <section id="usage" className="space-y-4 scroll-mt-28">
              <h2 className="text-xl font-bold font-sans text-gray-900 border-b border-gray-100 pb-2">
                2. How We Use Information
              </h2>
              <p>
                We use collected data to deliver, optimize, and secure our services. Specific uses include:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Formulating custom SEO proposals and software development roadmaps.</li>
                <li>Fulfilling direct communication requested via phone and mail dispatches.</li>
                <li>Conducting anonymous statistical audits for retail and D2C traffic performance.</li>
                <li>Protecting our servers from unauthorized access or malicious crawlers.</li>
              </ul>
            </section>

            <section id="protection" className="space-y-4 scroll-mt-28">
              <h2 className="text-xl font-bold font-sans text-gray-900 border-b border-gray-100 pb-2">
                3. Data Protection Standards
              </h2>
              <p>
                Alphaedges maintains high-standard digital protective guards. We process and transmit client data securely via SSL/TLS encryptions. All client-provided data is kept confidential and is never shared, rented, or distributed to external marketing entities without explicit written authorization.
              </p>
            </section>

            <section id="cookies" className="space-y-4 scroll-mt-28">
              <h2 className="text-xl font-bold font-sans text-gray-900 border-b border-gray-100 pb-2">
                4. Cookie Policies
              </h2>
              <p>
                Our system uses minimal, lightweight technical cookies to remember selected service states, track aggregate site usage, and support specific speed optimizations. You may configure your browser to reject all cookies, though some layout functions may perform with minor lag.
              </p>
            </section>

            <section id="contact" className="space-y-4 scroll-mt-28">
              <h2 className="text-xl font-bold font-sans text-gray-900 border-b border-gray-100 pb-2">
                5. Contact Information
              </h2>
              <p>
                If you have any questions or require clarification regarding our data protection standards, please contact our administrative node:
              </p>
              <div className="bg-amber-50/30 p-4 border border-amber-100 rounded text-xs font-mono text-gray-600 space-y-1">
                <div>ALPHAEDGES LEGAL DIVISION</div>
                <div>Sivasakthi Colony, Ganapathy, Coimbatore, Tamil Nadu 641044</div>
                <div>Email: info@alphaedges.com</div>
                <div>Phone: 084897 31290</div>
              </div>
            </section>

          </div>

        </div>

      </div>
    </motion.div>
  );
}

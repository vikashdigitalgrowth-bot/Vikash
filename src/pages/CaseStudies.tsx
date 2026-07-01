import React, { useEffect } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, Zap, Flame, ShieldAlert } from "lucide-react";

interface CaseStudy {
  client: string;
  engine: string;
  fuel: string;
  metric: string;
  description: string;
}

export default function CaseStudies({ onNavigate }: { onNavigate: (path: string) => void }) {
  useEffect(() => {
    document.title = "Client Success & Digital Transformation Case Studies | Alphaedges";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Explore real-world case studies of digital transformation, high-performance web applications, and optimized marketing funnels by Alphaedges in Coimbatore."
      );
    }
    window.scrollTo(0, 0);
  }, []);

  const cases: CaseStudy[] = [
    {
      client: "Texmo Industries Portal",
      engine: "Next.js Web Client, custom Node REST API",
      fuel: "Hyper-targeted Local Map Pack SEO",
      metric: "300% Increase in Inbound B2B Leads",
      description: "Engineered a high-performance customer support portal connected with active local map citation funnels for direct client acquisition."
    },
    {
      client: "Coimbatore Textile Hub",
      engine: "Custom Headless Shopify, Tailwind CSS",
      fuel: "Dynamic Klaviyo Flow Automation",
      metric: "4.2x ROAS & 42% Less Cart Abandonment",
      description: "Re-architected the checkout funnel with sub-second response times, integrated direct bank checkouts, and segmented trigger alerts."
    },
    {
      client: "Elgi Logistics Manager",
      engine: "React, Express Server, PostgreSQL",
      fuel: "High-volume transactional SMS triggers",
      metric: "₹18L+ Monthly Operations Cost Saved",
      description: "Streamlined field executive dispatches through secure internal tracking portals, reducing manual coordination errors to zero."
    },
    {
      client: "KGISL Medical System",
      engine: "Kotlin Native Client, AWS Core",
      fuel: "Compliant Double-Opt-In CRM Pipeline",
      metric: "98% Patient Booking Speed Increase",
      description: "Architected secure patient record workflows with direct notifications and automated support chatbots."
    },
    {
      client: "PSG Educational Portal",
      engine: "React SPA, Cloud Firestore",
      fuel: "Executive Personal Branding (CEOs & Trustees)",
      metric: "3.2M Impressions in 90 Days",
      description: "Built the educational network authority by optimizing executive LinkedIn posting flows and personal websites."
    },
    {
      client: "LMW Spares Wholesale",
      engine: "GraphQL Gateway, React Frontend",
      fuel: "B2B Account-Based WhatsApp Broadcasts",
      metric: "48% Pipeline Velocity Improvement",
      description: "Implemented batch-ordering wholesale grids integrated into older ERP pipelines, delivering secure, real-time pricing lists."
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-[#0B0F19] min-h-screen text-gray-300 pt-24 pb-16 relative overflow-hidden"
    >
      {/* Decorative ambient background mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(#FBBF24_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Navigation Breadcrumb */}
        <button 
          onClick={() => onNavigate("/")}
          className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-400 hover:text-[#FBBF24] mb-8 transition-colors group cursor-pointer focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to Home</span>
        </button>

        {/* Header */}
        <div className="border-l-4 border-[#FBBF24] pl-6 mb-16">
          <span className="text-[10px] font-mono tracking-widest text-[#FBBF24] uppercase font-bold">
            ALPHAEDGES PROOF OF WORK
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tighter mt-2 leading-none">
            Proof of Work: Digital Transformation Case Studies
          </h1>
          <p className="text-gray-400 text-sm max-w-2xl mt-4 leading-relaxed font-light">
            Surgical execution combining custom software architectures with objective, data-driven marketing loops. We deliver measurable, audited client success.
          </p>
        </div>

        {/* Cards Grid - Stunning Charcoal Theme */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {cases.map((cs, idx) => (
            <div 
              key={idx} 
              className="bg-[#111827] border border-gray-800 rounded-xl p-6 hover:border-[#FBBF24]/50 transition-all duration-300 shadow-xl flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono tracking-wider text-gray-500 uppercase">CASE_STUDY_0{idx + 1}</span>
                  <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-[#FBBF24] transition-colors" />
                </div>

                <h3 className="text-xl font-bold text-white font-sans tracking-tight mb-2 group-hover:text-[#FBBF24] transition-colors">
                  {cs.client}
                </h3>
                
                <p className="text-xs text-gray-400 leading-relaxed mb-6">
                  {cs.description}
                </p>

                {/* Engine vs Fuel */}
                <div className="space-y-2.5 mb-6 border-t border-gray-800/60 pt-4">
                  <div className="flex items-start gap-2 text-xs">
                    <Zap className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[9px] font-mono uppercase tracking-wider text-gray-500 block">Engine (Tech Stack)</span>
                      <span className="text-gray-300 font-medium">{cs.engine}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-xs">
                    <Flame className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[9px] font-mono uppercase tracking-wider text-gray-500 block">Fuel (Strategy)</span>
                      <span className="text-gray-300 font-medium">{cs.fuel}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bold Metric Outcome */}
              <div className="bg-amber-400/5 border border-amber-400/10 rounded-lg p-3.5 text-center mt-4">
                <span className="text-[9px] font-mono uppercase tracking-wider text-[#FBBF24]/70 block mb-0.5">Audited Outcome</span>
                <span className="text-base font-extrabold text-[#FBBF24] tracking-tight">{cs.metric}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/5 border border-amber-500/20 rounded-xl p-8 text-center space-y-6 relative overflow-hidden">
          <div className="relative z-10 space-y-3">
            <h3 className="text-2xl font-bold text-white font-sans">Ready to co-author our next metric success?</h3>
            <p className="text-xs text-gray-400 max-w-lg mx-auto">
              Our engineering sprint can analyze your system bottlenecks and map high-performance organic or automation funnels.
            </p>
          </div>
          <button
            onClick={() => onNavigate("/#contact")}
            className="relative z-10 px-8 py-3.5 rounded bg-[#FBBF24] hover:bg-[#F59E0B] text-gray-900 text-xs font-mono font-bold tracking-widest uppercase transition-colors inline-block cursor-pointer focus:outline-none"
          >
            Initiate Project Inquiry
          </button>
        </div>

      </div>
    </motion.div>
  );
}

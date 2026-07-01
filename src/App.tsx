import React, { useState, useEffect, useRef } from "react";
import { 
  ArrowRight, 
  Layers, 
  Code, 
  Smartphone, 
  Database, 
  ShoppingBag, 
  Search, 
  Sparkles, 
  TrendingUp, 
  Mail, 
  MessageSquare, 
  Zap, 
  CheckCircle, 
  ChevronDown, 
  ChevronUp, 
  MapPin, 
  Phone, 
  Globe, 
  Award, 
  Shield, 
  Clock, 
  X, 
  Send,
  Users,
  BarChart,
  ThumbsUp,
  Cpu
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// --- Page Imports ---
import MobileApplication from "./pages/MobileApplication";
import CustomApplication from "./pages/CustomApplication";
import ECommerceApplication from "./pages/ECommerceApplication";
import PersonalBranding from "./pages/PersonalBranding";
import SocialMediaManagement from "./pages/SocialMediaManagement";
import SearchEngineOptimization from "./pages/SearchEngineOptimization";
import EmailMarketing from "./pages/EmailMarketing";
import WhatsAppMarketing from "./pages/WhatsAppMarketing";
import SmsMarketing from "./pages/SmsMarketing";
import ProductGrowthMarketing from "./pages/ProductGrowthMarketing";
import CaseStudies from "./pages/CaseStudies";
import Blogs from "./pages/Blogs";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";

// --- Types & Interfaces ---
interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: React.ComponentType<{ className?: string }>;
  metrics: string;
  techs: string[];
  silo: "Technology" | "Digital Marketing";
}

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export default function App() {
  // --- Routing & Navigation State ---
  const [currentPath, setCurrentPath] = useState<string>(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState(null, "", path);
    setCurrentPath(path);
    if (path.includes("#")) {
      const hash = path.split("#")[1];
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  };

  const getServicePath = (id: string): string | null => {
    switch (id) {
      case "mobile":
        return "/services/technology/mobile-application";
      case "custom":
        return "/services/technology/custom-application";
      case "ecommerce":
        return "/services/technology/e-commerce-application";
      case "branding":
        return "/services/digital-marketing/personal-branding";
      case "social":
        return "/services/digital-marketing/social-media-management";
      case "seo":
        return "/services/digital-marketing/search-engine-optimization";
      case "email":
        return "/services/digital-marketing/email-marketing";
      case "whatsapp":
        return "/services/digital-marketing/whatsapp-marketing";
      case "sms":
        return "/services/digital-marketing/sms-marketing";
      case "growth":
        return "/services/digital-marketing/product-growth-marketing";
      default:
        return null;
    }
  };

  // --- States ---
  const [selectedSilo, setSelectedSilo] = useState<"Technology" | "Digital Marketing">("Technology");
  const [selectedServiceId, setSelectedServiceId] = useState<string>("website");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [techDropdownOpen, setTechDropdownOpen] = useState<boolean>(false);
  const [marketingDropdownOpen, setMarketingDropdownOpen] = useState<boolean>(false);
  
  // --- Interactive ROI Calculator State ---
  const [budget, setBudget] = useState<number>(15000); // Monthly INR marketing budget
  const [currentTraffic, setCurrentTraffic] = useState<number>(5000); // Monthly unique visits
  const [avgOrderValue, setAvgOrderValue] = useState<number>(2000); // INR average transaction value

  // --- Lead Form State ---
  const [leadForm, setLeadForm] = useState({
    name: "",
    email: "",
    phone: "",
    silo: "Technology",
    service: "Website Development",
    company: "",
    message: ""
  });
  const [formSuccess, setFormSuccess] = useState<boolean>(false);

  // --- Scroll to Top Button State ---
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // --- Refs for Smooth Scrolling ---
  const homeRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const silosRef = useRef<HTMLDivElement>(null);
  const calculatorRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  // --- Schema Markup Injection (LocalBusiness & FAQPage) ---
  useEffect(() => {
    const existingScript = document.getElementById("alphaedges-ld-json");
    if (existingScript) {
      existingScript.remove();
    }

    const schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "LocalBusiness",
          "@id": "https://alphaedges.com/#localbusiness",
          "name": "Alphaedges",
          "image": "https://alphaedges.com/assets/logo.png",
          "telephone": "084897 31290",
          "email": "info@alphaedges.com",
          "priceRange": "$$",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Sivasakthi Colony, Ganapathy",
            "addressLocality": "Coimbatore",
            "addressRegion": "Tamil Nadu",
            "postalCode": "641044",
            "addressCountry": "IN"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://alphaedges.com/#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What web development services does Alphaedges offer in Coimbatore?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Alphaedges offers software development, website development, mobile application development, custom web app engineering, and high-performance e-commerce portals optimized for Core Web Vitals and SEO."
              }
            },
            {
              "@type": "Question",
              "name": "How does Alphaedges improve digital marketing performance?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We combine personal branding, social media management, targeted paid ads, local & technical SEO, email workflows, and messaging automations (WhatsApp & SMS) to drive predictable growth."
              }
            }
          ]
        }
      ]
    };

    const script = document.createElement("script");
    script.id = "alphaedges-ld-json";
    script.type = "application/ld+json";
    script.innerHTML = JSON.stringify(schemaData);
    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.getElementById("alphaedges-ld-json");
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, []);

  // --- Scroll to Section ---
  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>, sectionId?: string) => {
    if (currentPath !== "/") {
      navigateTo("/" + (sectionId ? `#${sectionId}` : ""));
      return;
    }
    if (ref && ref.current) {
      const offset = 85;
      const elementPosition = ref.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setMobileMenuOpen(false);
      setTechDropdownOpen(false);
      setMarketingDropdownOpen(false);
    }
  };

  // --- Data structures ---
  const services: Service[] = [
    // Technology Silo
    {
      id: "software",
      title: "Software Development",
      shortDesc: "Bespoke SaaS applications and robust core system engineering designed for corporate scalability.",
      fullDesc: "We design and engineer tailored enterprise software architectures that automate workflows, reduce human overhead, and secure your proprietary data assets. From internal database hubs to bespoke cloud-native systems, we build with precision, agility, and ultimate uptime.",
      icon: Cpu,
      metrics: "99.99% Operational Uptime",
      techs: ["TypeScript", "Node.js", "PostgreSQL", "Docker", "AWS Cloud", "GraphQL"],
      silo: "Technology"
    },
    {
      id: "website",
      title: "Website Development",
      shortDesc: "High-speed, semantic, and scroll-stopping custom marketing sites with zero builder bloat.",
      fullDesc: "We build modern, light-speed static and server-rendered websites engineered specifically to pass Google's strictest Core Web Vitals metrics. Hand-coded setups ensure rapid content delivery, pristine responsiveness across all viewports, and native conversion funnels.",
      icon: Code,
      metrics: "0.8s LCP Speed Average",
      techs: ["React", "Vite", "Tailwind CSS", "Next.js", "Framer Motion", "Vercel"],
      silo: "Technology"
    },
    {
      id: "mobile",
      title: "Mobile Application",
      shortDesc: "Cross-platform iOS and Android app experiences delivering native speed and clean aesthetics.",
      fullDesc: "Expand your reach into the palms of your customers. We develop robust iOS and Android mobile solutions featuring offline support, biometric security, micro-animations, and background task processing.",
      icon: Smartphone,
      metrics: "4.9★ Store Rating Average",
      techs: ["React Native", "Expo", "Flutter", "Firebase", "App Store Connect", "Play Console"],
      silo: "Technology"
    },
    {
      id: "custom",
      title: "Custom Web Applications",
      shortDesc: "Highly interactive dashboard platforms, portals, and proprietary cloud-based workflows.",
      fullDesc: "Whether you need a dedicated corporate partner portal, an automated student portal, or a complex real-time operations dashboard, we engineer rich web applications that scale with secure OAuth authentications and real-time data sync.",
      icon: Layers,
      metrics: "+40% Operational Efficiency Gain",
      techs: ["React.js", "Express API", "Drizzle ORM", "Redis Cache", "WebSockets"],
      silo: "Technology"
    },
    {
      id: "ecommerce",
      title: "E-Commerce Architecture",
      shortDesc: "Frictionless checkout paths, smart cart upsells, and highly scalable inventory nodes.",
      fullDesc: "Turn simple browsers into repeat consumers. We build elite direct-to-consumer online shopping platforms featuring multi-gateway checkouts, automated invoice cycles, dynamic discount engines, and lightning-fast loading speeds.",
      icon: ShoppingBag,
      metrics: "+32% Cart Conversion Boost",
      techs: ["Custom Shopify Engine", "Next.js Commerce", "Stripe API", "Razorpay Integration", "Tailwind"],
      silo: "Technology"
    },
    // Digital Marketing Silo
    {
      id: "branding",
      title: "Personal Branding",
      shortDesc: "Transform corporate executives and founders into authoritative industry voices.",
      fullDesc: "In the modern B2B market, buyers trust authentic founders more than faceless brands. We strategize and write customized content hooks, construct visual assets, and secure feature placements to drive executive authority.",
      icon: Sparkles,
      metrics: "10x LinkedIn Impression Growth",
      techs: ["Executive Copywriting", "PR Strategy", "Visual Styleguides", "Video Scripting"],
      silo: "Digital Marketing"
    },
    {
      id: "social",
      title: "Social Media Management",
      shortDesc: "Aesthetic, story-driven social campaigns that foster true organic communities.",
      fullDesc: "We take full ownership of your visual and copy identity across LinkedIn, Instagram, and YouTube. No low-effort templates—we create tailored infographics, high-retention video shorts, and data-driven calendars.",
      icon: ThumbsUp,
      metrics: "+180% Year-over-Year Engagement",
      techs: ["Social Media Planners", "Figma Design", "Adobe Premier Pro", "Analytics Trackers"],
      silo: "Digital Marketing"
    },
    {
      id: "ads",
      title: "Performance Marketing",
      shortDesc: "Laser-targeted paid advertising campaigns optimizing for actual pipeline revenue.",
      fullDesc: "Stop throwing budgets into blind impression metrics. We optimize Meta, Google, and LinkedIn ad assets to acquire high-intent sales pipelines, utilizing automated tracking pixels and creative variation testing.",
      icon: TrendingUp,
      metrics: "3.8x Average Ad Spend ROI (ROAS)",
      techs: ["Google Ads Suite", "Meta Ads Manager", "LinkedIn Ads", "Conversion Pixels", "UTM Tracking"],
      silo: "Digital Marketing"
    },
    {
      id: "seo",
      title: "Local & Technical SEO",
      shortDesc: "Command Google search results pages for commercial-intent buyer keywords.",
      fullDesc: "We build localized, technical SEO frameworks that position your agency or enterprise atop local search results in Coimbatore and global targeted regions. We run deep structural audits, build crawlable index mappings, and deploy quality local backlinks.",
      icon: Search,
      metrics: "Top 3 Local Map Pack Rank",
      techs: ["Rank Math Expert", "Ahrefs", "Google Search Console", "Semantic Schema", "Backlink Engines"],
      silo: "Digital Marketing"
    },
    {
      id: "email",
      title: "Email Marketing",
      shortDesc: "High-deliverability newsletters, automated behavioral drip flows, and segmentation.",
      fullDesc: "Re-engage cold traffic and nurture leads into high-paying clients. We design pristine newsletter layouts and engineer automated workflows that trigger based on precise customer behavior.",
      icon: Mail,
      metrics: "42.5% Average Email Open Rate",
      techs: ["Klaviyo", "Mailchimp", "Brevo API", "Segmentations", "Behavioral Drips"],
      silo: "Digital Marketing"
    },
    {
      id: "whatsapp",
      title: "WhatsApp Marketing",
      shortDesc: "Official WhatsApp Cloud API flows for interactive automated client alerts.",
      fullDesc: "Unlock a 98% open-rate channel. We integrate official WhatsApp API workflows that automatically trigger transactional updates, booking alerts, and conversational support channels.",
      icon: MessageSquare,
      metrics: "98% Message Read Rate",
      techs: ["WhatsApp Cloud API", "Twilio Node", "Interactive Sandboxes", "Chatbot Flows"],
      silo: "Digital Marketing"
    },
    {
      id: "sms",
      title: "SMS Campaigns",
      shortDesc: "High-speed transactional SMS delivery for alerts, updates, and key flash sales.",
      fullDesc: "We provide compliant, localized SMS API pipelines designed to deliver immediate OTPs, shipping confirmations, and targeted geographical promos within milliseconds.",
      icon: Zap,
      metrics: "99.8% Gateway Handshake Rate",
      techs: ["SMS Gateways", "Transactional APIs", "DND-Compliant Registers", "Shortcode Routing"],
      silo: "Digital Marketing"
    },
    {
      id: "growth",
      title: "Growth Hacking",
      shortDesc: "High-tempo creative marketing experiments to bypass standard scaling ceilings.",
      fullDesc: "We audit your entire lead acquisition pipeline and design viral product-led mechanics, customized referral programs, and optimized user acquisition tests.",
      icon: Users,
      metrics: "2.4x Growth Velocity Multiplier",
      techs: ["Pipeline Funnels", "A/B Testing Labs", "Referral Loops", "Behavioral Analytics"],
      silo: "Digital Marketing"
    }
  ];

  const faqs: FAQ[] = [
    {
      id: 1,
      question: "What makes Alphaedges different from generic IT and marketing agencies in Coimbatore?",
      answer: "Most traditional agencies are split—they either only code or only write marketing copy. This results in slow websites that don't sell, or great ad campaigns pointing to broken forms. Alphaedges blends modern frontend engineering (Vite, React, custom APIs) with conversion-first growth marketing and Rank Math SEO, ensuring your software is performant and generates real-world pipeline revenue."
    },
    {
      id: 2,
      question: "Do you build custom websites or use heavy premade themes?",
      answer: "We are strictly a hand-code studio. We write light, semantic custom React structures with Tailwind CSS. This eliminates 95% of server bloat, resulting in page speeds under 1 second. Fast sites rank higher on search engines and reduce mobile customer bounce rates."
    },
    {
      id: 3,
      question: "Can we hire you for specific marketing silos like Google Ads or SEO alone?",
      answer: "Absolutely. While we deliver maximum growth when engineering and marketing silos are unified, you can easily partner with Alphaedges to run hyper-targeted paid ads, audit/boost your organic Local SEO ranking, or build specific mobile apps."
    },
    {
      id: 4,
      question: "What is your typical project delivery schedule?",
      answer: "Standard high-performance corporate website launches take between 2 to 4 weeks. Complex custom software portals, SaaS applications, or detailed React Native mobile apps vary from 6 to 12 weeks, depending on the operational features requested."
    },
    {
      id: 5,
      question: "Do you offer post-launch maintenance, cloud backups, and security updates?",
      answer: "Yes, our engineering team provides monthly premium service plans. This includes real-time database monitoring, scheduled automatic cloud backups, security patching, and periodic Core Web Vitals optimization to keep your system performing flawlessly."
    }
  ];

  // --- Calculations for Estimator ---
  // Simple conservative estimate: 
  // Custom SEO/Speed Optimization from Alphaedges typically improves traffic conversion rates from 1% to 3.5%
  // Optimizing ad spend through targeted copywriting and tracking reduces bounce rates by 40%
  const currentConversions = Math.round(currentTraffic * 0.012);
  const alphaedgesConversions = Math.round(currentTraffic * 0.041);
  const currentRevenue = currentConversions * avgOrderValue;
  const alphaedgesRevenue = alphaedgesConversions * avgOrderValue;
  const growthMultiplier = (alphaedgesRevenue - currentRevenue).toLocaleString("en-IN");
  
  // Ad budget estimation: Alphaedges' conversion-oriented paid campaigns generate an average 3.5x Return on Ad Spend (ROAS)
  const simulatedAdRevenue = Math.round(budget * 3.6);

  // --- Form submission handler ---
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.phone || !leadForm.email) {
      alert("Please provide your name, phone, and email so our specialist can reach out.");
      return;
    }
    setFormSuccess(true);
    setTimeout(() => {
      setLeadForm({
        name: "",
        email: "",
        phone: "",
        silo: "Technology",
        service: "Website Development",
        company: "",
        message: ""
      });
      setFormSuccess(false);
    }, 4500);
  };

  const handleServiceSelect = (id: string, silo: "Technology" | "Digital Marketing") => {
    const path = getServicePath(id);
    if (path) {
      navigateTo(path);
      setTechDropdownOpen(false);
      setMarketingDropdownOpen(false);
      setMobileMenuOpen(false);
    } else {
      setSelectedSilo(silo);
      setSelectedServiceId(id);
      scrollTo(servicesRef);
    }
  };

  const activeService = services.find(s => s.id === selectedServiceId) || services[1];

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#374151] font-sans antialiased selection:bg-[#FBBF24] selection:text-[#111827] overflow-x-hidden relative">
      
      {/* Subtle Ambient Dots for Modern Premium Tech Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(#E5E7EB_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none z-0" />

      {/* --- PREMIUM GLOBAL HEADER & SITE NAVIGATION --- */}
      <header className="sticky top-0 z-50 bg-white/90 border-b border-gray-100 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <button onClick={() => navigateTo("/")} className="flex items-center gap-2 group cursor-pointer text-left focus:outline-none">
            <span className="text-2xl font-black tracking-tighter text-[#111827] font-sans">
              ALPHAEDGES<span className="text-[#FBBF24]">.</span>
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[8px] tracking-widest font-mono font-bold bg-[#FBBF24]/10 text-[#D97706] uppercase border border-[#FBBF24]/20">
              Coimbatore
            </span>
          </button>

          {/* Desktop Nav Silos */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-mono font-bold uppercase tracking-wider">
            <button 
              onClick={() => navigateTo("/")} 
              className="text-gray-500 hover:text-[#111827] transition-all cursor-pointer py-2 border-b-2 border-transparent hover:border-[#FBBF24]/40"
            >
              Home
            </button>

            {/* Software Space dropdown trigger */}
            <div className="relative">
              <button 
                onClick={() => {
                  setTechDropdownOpen(!techDropdownOpen);
                  setMarketingDropdownOpen(false);
                }}
                className="text-gray-500 hover:text-[#111827] flex items-center gap-1.5 transition-all cursor-pointer py-2 border-b-2 border-transparent hover:border-[#FBBF24]/40"
              >
                <span>Software Space</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${techDropdownOpen ? "rotate-180 text-[#D97706]" : ""}`} />
              </button>
              
              <AnimatePresence>
                {techDropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-gray-100 p-2 z-50"
                  >
                    <div className="text-[9px] text-[#D97706] font-mono tracking-widest font-bold px-3 py-1 bg-amber-50 rounded mb-1 uppercase">
                      Software Services
                    </div>
                    {services.filter(s => s.silo === "Technology").map(s => (
                      <button
                        key={s.id}
                        onClick={() => {
                          handleServiceSelect(s.id, "Technology");
                          setTechDropdownOpen(false);
                        }}
                        className="w-full text-left px-3 py-2.5 rounded hover:bg-gray-50 flex items-start gap-2.5 transition-colors group cursor-pointer"
                      >
                        <s.icon className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                        <div>
                          <div className="text-xs font-sans font-bold text-gray-800 tracking-tight group-hover:text-amber-600 transition-colors">{s.title}</div>
                          <div className="text-[10px] font-sans text-gray-400 lowercase truncate max-w-[200px]">{s.shortDesc}</div>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Digital Space dropdown trigger */}
            <div className="relative">
              <button 
                onClick={() => {
                  setMarketingDropdownOpen(!marketingDropdownOpen);
                  setTechDropdownOpen(false);
                }}
                className="text-gray-500 hover:text-[#111827] flex items-center gap-1.5 transition-all cursor-pointer py-2 border-b-2 border-transparent hover:border-[#FBBF24]/40"
              >
                <span>Digital Space</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${marketingDropdownOpen ? "rotate-180 text-[#D97706]" : ""}`} />
              </button>
              
              <AnimatePresence>
                {marketingDropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-gray-100 p-2 z-50 max-h-[420px] overflow-y-auto custom-scrollbar"
                  >
                    <div className="text-[9px] text-[#D97706] font-mono tracking-widest font-bold px-3 py-1 bg-amber-50 rounded mb-1 uppercase">
                      Digital Services
                    </div>
                    {services.filter(s => s.silo === "Digital Marketing").map(s => (
                      <button
                        key={s.id}
                        onClick={() => {
                          handleServiceSelect(s.id, "Digital Marketing");
                          setMarketingDropdownOpen(false);
                        }}
                        className="w-full text-left px-3 py-2.5 rounded hover:bg-gray-50 flex items-start gap-2.5 transition-colors group cursor-pointer"
                      >
                        <s.icon className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                        <div>
                          <div className="text-xs font-sans font-bold text-gray-800 tracking-tight group-hover:text-amber-600 transition-colors">{s.title}</div>
                          <div className="text-[10px] font-sans text-gray-400 lowercase truncate max-w-[200px]">{s.shortDesc}</div>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button 
              onClick={() => navigateTo("/case-studies")} 
              className="text-gray-500 hover:text-[#111827] transition-all cursor-pointer py-2 border-b-2 border-transparent hover:border-[#FBBF24]/40"
            >
              Our Clients
            </button>

            <button 
              onClick={() => scrollTo(contactRef, "contact-section")} 
              className="text-gray-500 hover:text-[#111827] transition-all cursor-pointer py-2 border-b-2 border-transparent hover:border-[#FBBF24]/40"
            >
              Contact
            </button>

            <button 
              onClick={() => navigateTo("/blogs")} 
              className="text-gray-500 hover:text-[#111827] transition-all cursor-pointer py-2 border-b-2 border-transparent hover:border-[#FBBF24]/40"
            >
              Blogs
            </button>
          </nav>

          {/* Contact Actions */}
          <div className="hidden lg:flex items-center gap-6">
            <a 
              href="tel:08489731290" 
              className="text-xs text-gray-600 hover:text-[#111827] font-mono font-bold flex items-center gap-1.5 transition-all"
              id="header-phone-cta"
            >
              <Phone className="w-4 h-4 text-[#D97706]" />
              <span>084897 31290</span>
            </a>
            <button 
              onClick={() => scrollTo(contactRef, "contact-section")}
              className="px-5 py-2.5 rounded-md bg-[#FBBF24] hover:bg-[#F59E0B] text-gray-900 text-[11px] font-mono font-bold tracking-wider uppercase transition-all shadow-sm hover:shadow-md cursor-pointer border border-[#F59E0B]/20"
              id="header-consultation-cta"
            >
              Request Consultation
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-600 hover:text-black hover:bg-gray-100 transition-all cursor-pointer"
            id="mobile-hamburger-btn"
            aria-label="Toggle Navigation Drawer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>

        </div>
      </header>

      {/* Mobile Drawer Menu overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 bg-white z-50 lg:hidden flex flex-col justify-between p-6"
            id="mobile-nav-drawer"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                <span className="text-xl font-black text-[#111827] tracking-tighter">
                  ALPHAEDGES<span className="text-[#FBBF24]">.</span>
                </span>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-md text-gray-500 hover:text-black cursor-pointer"
                  id="mobile-nav-close-btn"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Items in Drawer */}
              <nav className="flex flex-col gap-5 pt-8 text-sm uppercase tracking-widest font-mono font-bold text-left overflow-y-auto max-h-[60vh] pr-2 custom-scrollbar">
                <button 
                  onClick={() => {
                    navigateTo("/");
                    setMobileMenuOpen(false);
                  }} 
                  className="text-gray-500 hover:text-[#111827] transition-all text-left"
                >
                  Home
                </button>

                <div className="border-t border-gray-100 pt-4 mt-2">
                  <div className="text-[10px] text-[#D97706] tracking-wider mb-2 font-bold font-mono">SOFTWARE SPACE</div>
                  <div className="grid grid-cols-1 gap-2.5 pl-2">
                    {services.filter(s => s.silo === "Technology").map(s => (
                      <button 
                        key={s.id}
                        onClick={() => handleServiceSelect(s.id, "Technology")}
                        className="text-xs text-gray-700 hover:text-[#111827] transition-all text-left flex items-center gap-2 font-sans"
                      >
                        <s.icon className="w-3.5 h-3.5 text-[#D97706]" />
                        <span>{s.title}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4 mt-2">
                  <div className="text-[10px] text-[#D97706] tracking-wider mb-2 font-bold font-mono">DIGITAL SPACE</div>
                  <div className="grid grid-cols-2 gap-2.5 pl-2 max-h-36 overflow-y-auto">
                    {services.filter(s => s.silo === "Digital Marketing").map(s => (
                      <button 
                        key={s.id}
                        onClick={() => handleServiceSelect(s.id, "Digital Marketing")}
                        className="text-[11px] text-gray-700 hover:text-[#111827] transition-all text-left flex items-center gap-1.5 font-sans"
                      >
                        <s.icon className="w-3 h-3 text-[#D97706]" />
                        <span className="truncate">{s.title}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => {
                    navigateTo("/case-studies");
                    setMobileMenuOpen(false);
                  }} 
                  className="text-gray-500 hover:text-[#111827] transition-all text-left border-t border-gray-100 pt-4"
                >
                  Our Clients
                </button>
                <button 
                  onClick={() => {
                    scrollTo(contactRef, "contact-section");
                    setMobileMenuOpen(false);
                  }} 
                  className="text-gray-500 hover:text-[#111827] transition-all text-left"
                >
                  Contact
                </button>
                <button 
                  onClick={() => {
                    navigateTo("/blogs");
                    setMobileMenuOpen(false);
                  }} 
                  className="text-gray-500 hover:text-[#111827] transition-all text-left"
                >
                  Blogs
                </button>
              </nav>
            </div>

            <div className="space-y-4 pt-6 border-t border-gray-100 font-mono text-xs text-left">
              <a href="tel:08489731290" className="flex items-center gap-3 text-gray-600 hover:text-black">
                <Phone className="w-4 h-4 text-[#D97706]" />
                <span>084897 31290</span>
              </a>
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  scrollTo(contactRef, "contact-section");
                }}
                className="w-full text-center py-3.5 rounded bg-[#FBBF24] text-gray-900 hover:bg-[#F59E0B] font-bold uppercase tracking-wider transition-colors cursor-pointer border border-[#F59E0B]/20"
              >
                Start Growth Sprint
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {currentPath === "/" ? (
          <motion.main 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative z-10"
          >

        {/* --- HERO SECTION --- */}
        <section 
          ref={homeRef}
          id="hero-section" 
          className="relative pt-12 pb-24 md:pt-20 md:pb-32 px-4 sm:px-6 lg:px-8 z-10 overflow-hidden"
        >
          <div className="max-w-7xl mx-auto relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Semantic Headline Hierarchy & Strategic Narrative */}
              <div className="lg:col-span-7 space-y-8 text-left">
                
                {/* Micro Cyber Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-200 bg-amber-50">
                  <span className="w-2 h-2 rounded-full bg-[#D97706] animate-pulse" />
                  <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#D97706] font-extrabold">
                    Coimbatore's Premium Growth Engine
                  </span>
                </div>

                <div className="space-y-4">
                  <span className="text-xs text-[#D97706] font-mono font-bold tracking-[0.2em] uppercase block">
                    FOUNDATION • TECHNOLOGY • DIGITAL MARKETING SILOS
                  </span>
                  
                  {/* Exactly ONE H1 per Page - Rank Math Compliant */}
                  <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#111827] leading-[1.05] font-sans">
                    Premium IT & Digital Marketing Agency in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D97706] to-[#FBBF24]">Coimbatore</span>
                  </h1>
                  
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-700 tracking-tight">
                    We Engineer Pristine Software Stacks. We Direct Multi-Million Revenue Campaigns.
                  </h2>
                </div>

                <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl">
                  In a saturated digital environment, cookie-cutter templates render your enterprise invisible. When custom software architectures are slow, responsive interfaces break, or digital campaigns run without built-in technical SEO, your operational conversion rate dies. 
                  <strong> Alphaedges</strong> bridges the functional gap. We hand-craft blazing fast website development, engineer custom SaaS apps, and execute performance marketing campaigns constructed exclusively for corporate market leadership.
                </p>

                {/* Hero CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button 
                    onClick={() => scrollTo(contactRef)}
                    className="px-8 py-4 rounded-md bg-[#FBBF24] hover:bg-[#F59E0B] text-gray-900 text-xs font-mono font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg cursor-pointer border border-[#F59E0B]/10"
                    id="hero-start-cta"
                  >
                    <span>START GROWTH SPRINT</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5] text-gray-900" />
                  </button>
                  <button 
                    onClick={() => scrollTo(silosRef, "silos")}
                    className="px-8 py-4 rounded-md bg-white hover:bg-[#FFFDF5] text-[#111827] border border-amber-200 hover:border-amber-400 text-xs font-mono font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
                    id="hero-services-cta"
                  >
                    <span>EXPLORE OUR STACK</span>
                    <Cpu className="w-4 h-4 text-[#D97706]" />
                  </button>
                </div>

                {/* Performance Grade Accents */}
                <div className="pt-8 border-t border-gray-100 grid grid-cols-3 gap-6 text-left">
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-[#111827]">99/100</div>
                    <div className="text-[9px] text-[#D97706] font-mono tracking-widest mt-1 uppercase font-extrabold">Core Web Vitals</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-[#111827]">3.8x</div>
                    <div className="text-[9px] text-gray-500 font-mono tracking-widest mt-1 uppercase font-extrabold">Average Paid ROAS</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-[#111827]">Zero</div>
                    <div className="text-[9px] text-[#D97706] font-mono tracking-widest mt-1 uppercase font-extrabold">Page Builder Bloat</div>
                  </div>
                </div>

              </div>

              {/* Right Column: High-End Live Interactive System Console Mockup */}
              <div className="lg:col-span-5 relative w-full flex justify-center">
                <div className="w-full max-w-md bg-white rounded-xl border border-amber-200 overflow-hidden shadow-xl relative text-left">
                  
                  {/* Browser-like Header bar */}
                  <div className="bg-amber-50/55 px-4 py-3 border-b border-amber-100 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444] inline-block"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] inline-block"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] inline-block"></span>
                    </div>
                    <div className="bg-white border border-amber-100 px-3 py-1 rounded text-[10px] font-mono text-gray-500 w-2/3 text-center truncate">
                      coimbatore.alphaedges.com
                    </div>
                    <div className="w-10"></div>
                  </div>

                  {/* Inside Console Simulator */}
                  <div className="p-6 space-y-6 font-mono text-xs text-gray-600 bg-[#FCFBF7] min-h-[340px] flex flex-col justify-between">
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-[10px] text-[#D97706] border-b border-amber-100 pb-2">
                        <span>SYS_ENGINE_ONLINE</span>
                        <span>NODE [IN_CBE]</span>
                      </div>
                      
                      {/* Active stats */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="text-gray-400">CRAWLER_SEO_COMPLIANCE</span>
                          <span className="text-[#D97706] font-bold">RANK MATH 100%</span>
                        </div>
                        <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-[#F59E0B] to-[#FBBF24] h-full w-[98%] rounded-full"></div>
                        </div>
                      </div>

                      {/* Micro Scorecard */}
                      <div className="p-3.5 rounded border border-amber-100 bg-white space-y-2.5">
                        <div className="text-[9px] text-[#111827] font-bold flex items-center gap-1.5 uppercase">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block"></span>
                          <span>Active Campaign Core metrics</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-center text-[10px] pt-1">
                          <div className="border-r border-amber-100">
                            <div className="text-emerald-600 font-bold">120ms</div>
                            <div className="text-gray-400 text-[8px] uppercase">Response</div>
                          </div>
                          <div className="border-r border-amber-100">
                            <div className="text-emerald-600 font-bold">0.8s</div>
                            <div className="text-gray-400 text-[8px] uppercase">LCP Speed</div>
                          </div>
                          <div>
                            <div className="text-emerald-600 font-bold">3.8x</div>
                            <div className="text-gray-400 text-[8px] uppercase">Ad ROAS</div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1 text-gray-400 text-[10px]">
                        <div>&gt; INITIALIZING LOCAL CONTENT SILOS... [OK]</div>
                        <div className="text-[#D97706]">&gt; INJECTING DYNAMIC SERVICE SCHEMA... [SUCCESS]</div>
                        <div>&gt; MAX COMPRESSION & MINIFIED SCRIPTS... [100%]</div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-amber-100 flex items-center justify-between text-[10px]">
                      <div>
                        <div className="text-gray-400 uppercase text-[8px]">Pipeline Optimization</div>
                        <div className="text-[#111827] font-bold">+41.2% Conversion boost</div>
                      </div>
                      <span className="px-2 py-1 bg-amber-100/50 border border-[#FBBF24]/50 rounded text-[#D97706] text-[9px] font-bold">
                        SECURED ENGINE
                      </span>
                    </div>

                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* --- SECTION: FOUNDATION & AGENCY PROFILE (ABOUT) --- */}
        <section 
          ref={aboutRef}
          id="about-section" 
          className="py-24 bg-white border-y border-gray-100 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-7xl mx-auto">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              
              {/* Left Column: Vision & Trust Statements */}
              <div className="space-y-6 text-left">
                <span className="text-xs text-[#D97706] font-mono tracking-widest uppercase bg-amber-50 px-3 py-1 rounded border border-amber-200 inline-block font-extrabold">
                  Agency Foundation
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold font-sans text-[#111827] tracking-tight">
                  High-Performance Code Meets Data-Driven Growth Marketing
                </h2>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  Established in Ganapathy, Coimbatore, Alphaedges is built on a simple technical conviction: **Software engineering must generate measurable B2B revenue pipeline**. We observed scaling local and international companies losing customers due to slow-loading sites, buggy databases, and disjointed marketing ads.
                </p>
                <p className="text-gray-600 leading-relaxed text-sm">
                  We engineered an fully integrated model where our **Technology Silo** builds custom software, web platforms, and mobile layouts that pass search engines' strict Web Vitals audits, and our **Digital Marketing Silo** creates targeted executive personal branding, performance ads, and automated messaging. 
                </p>

                {/* Foundation Bullet Points */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-gray-800 text-sm">Direct Coimbatore Support</h4>
                      <p className="text-xs text-gray-500">Based in Sivasakthi Colony, Ganapathy.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-gray-800 text-sm">Custom React Engineering</h4>
                      <p className="text-xs text-gray-500">No slow pre-made WordPress templates.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-gray-800 text-sm">Targeted Ads & SEO</h4>
                      <p className="text-xs text-gray-500">Rank Math compliant, verified conversions.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-gray-800 text-sm">Compliance Safeguards</h4>
                      <p className="text-xs text-gray-500">Compliant SMS & WhatsApp API integrations.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Visual Bento of Authority Indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                
                {/* Metric Card 1 */}
                <div className="p-6 rounded-lg bg-gray-50 border border-gray-100 flex flex-col justify-between hover:border-[#FBBF24]/40 transition-colors">
                  <Award className="w-8 h-8 text-[#D97706] mb-4" />
                  <div>
                    <h3 className="text-2xl font-black text-gray-900">Rank Math 100</h3>
                    <p className="text-xs text-gray-500 mt-1">SEO technical structures designed to rank high-intent commercial keywords locally & globally.</p>
                  </div>
                </div>

                {/* Metric Card 2 */}
                <div className="p-6 rounded-lg bg-gray-50 border border-gray-100 flex flex-col justify-between hover:border-[#FBBF24]/40 transition-colors">
                  <Zap className="w-8 h-8 text-[#D97706] mb-4" />
                  <div>
                    <h3 className="text-2xl font-black text-gray-900">&lt; 1 Second</h3>
                    <p className="text-xs text-gray-500 mt-1">Lightweight hand-coded React interfaces built to eliminate page lag and drive customer engagement.</p>
                  </div>
                </div>

                {/* Metric Card 3 */}
                <div className="p-6 rounded-lg bg-amber-50/40 border border-amber-200/80 text-gray-800 flex flex-col justify-between sm:col-span-2 hover:border-[#FBBF24]/40 transition-all shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <Shield className="w-8 h-8 text-[#D97706]" />
                    <span className="text-[9px] font-mono bg-amber-100 text-amber-800 px-2 py-0.5 rounded border border-amber-200">SECURITY FIRST</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-sans text-gray-900">Full-Stack Operational Auditing</h3>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                      We protect B2B assets through enterprise-grade database encryptions, transactional APIs, secure checkout loops, and official cloud platform alignments.
                    </p>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* --- SECTION: THE THREE SILOS --- */}
        <section 
          ref={silosRef}
          id="silos" 
          className="py-24 bg-gray-50 border-t border-b border-gray-100 px-4 sm:px-6 lg:px-8 text-left"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <span className="text-xs text-[#D97706] font-mono tracking-widest uppercase bg-amber-100/40 px-3 py-1 rounded border border-amber-200 inline-block font-extrabold mb-3">
                Our Architecture of Growth
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#111827] mb-6">
                Structured for Dominance
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
                We deploy specialized operational silos designed to capture enterprise market share through technical dominance and strategic visibility.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Silo 1: Foundation */}
              <motion.article 
                id="foundation" 
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="bg-white p-10 md:p-12 border border-gray-100 rounded-xl hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-[#111827] text-[#FBBF24] flex items-center justify-center mb-8 font-mono font-bold text-lg rounded-lg">
                    01
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-[#111827]">Foundation</h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-8">
                    Strategic brand positioning, UI/UX architecture, and data-driven market research to establish unshakeable corporate authority.
                  </p>
                </div>
                <button 
                  onClick={() => scrollTo(aboutRef, "about-section")}
                  className="font-bold text-[#111827] hover:text-[#D97706] flex items-center gap-2 uppercase text-xs tracking-widest transition-colors text-left focus:outline-none cursor-pointer"
                >
                  <span>View Blueprint &rarr;</span>
                </button>
              </motion.article>

              {/* Silo 2: Technology */}
              <motion.article 
                id="technology" 
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="bg-white p-10 md:p-12 border border-gray-100 rounded-xl hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-[#111827] text-[#FBBF24] flex items-center justify-center mb-8 font-mono font-bold text-lg rounded-lg">
                    02
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-[#111827]">Technology</h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-8">
                    Engineering pristine, scalable software stacks, custom web applications, and robust enterprise infrastructures that operate with zero friction.
                  </p>
                </div>
                <button 
                  onClick={() => {
                    setSelectedSilo("Technology");
                    scrollTo(servicesRef);
                  }}
                  className="font-bold text-[#111827] hover:text-[#D97706] flex items-center gap-2 uppercase text-xs tracking-widest transition-colors text-left focus:outline-none cursor-pointer"
                >
                  <span>View Tech Stack &rarr;</span>
                </button>
              </motion.article>

              {/* Silo 3: Digital Marketing */}
              <motion.article 
                id="marketing" 
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="bg-white p-10 md:p-12 border border-gray-100 rounded-xl hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-[#111827] text-[#FBBF24] flex items-center justify-center mb-8 font-mono font-bold text-lg rounded-lg">
                    03
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-[#111827]">Digital Marketing</h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-8">
                    Directing multi-million revenue campaigns via aggressive technical SEO, precision performance marketing, and relentless conversion optimization.
                  </p>
                </div>
                <button 
                  onClick={() => {
                    setSelectedSilo("Digital Marketing");
                    scrollTo(servicesRef);
                  }}
                  className="font-bold text-[#111827] hover:text-[#D97706] flex items-center gap-2 uppercase text-xs tracking-widest transition-colors text-left focus:outline-none cursor-pointer"
                >
                  <span>View Campaigns &rarr;</span>
                </button>
              </motion.article>
            </div>
          </div>
        </section>

        {/* --- SECTION: THE INTEGRATED HUB (SERVICES EXPLORER) --- */}
        <section 
          ref={servicesRef}
          id="services-hub-section" 
          className="py-24 bg-gray-50 border-b border-gray-100 px-4 sm:px-6 lg:px-8 text-left"
        >
          <div className="max-w-7xl mx-auto">
            
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs text-[#D97706] font-mono tracking-widest uppercase bg-amber-100/40 px-3 py-1 rounded border border-amber-200 inline-block font-extrabold">
                The Integrated Hub
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-sans text-gray-900 tracking-tight mt-4">
                Explore Our Technology & Digital Marketing Silos
              </h2>
              <p className="text-gray-600 text-sm mt-3">
                Alphaedges bridges the functional divide. Filter between our **Technology Silo** and our **Digital Marketing Silo** below to see how our engineering stack optimizes client acquisition.
              </p>

              {/* Silo Selection Buttons */}
              <div className="flex justify-center items-center gap-4 mt-8">
                <button
                  onClick={() => {
                    setSelectedSilo("Technology");
                    const techSvc = services.find(s => s.silo === "Technology");
                    if (techSvc) setSelectedServiceId(techSvc.id);
                  }}
                  className={`px-6 py-3 rounded-md text-xs font-mono font-bold uppercase tracking-wider transition-all border cursor-pointer ${selectedSilo === "Technology" ? "bg-[#FBBF24] border-[#FBBF24] text-gray-900 shadow-md" : "bg-white border-gray-200 text-gray-500 hover:text-black hover:border-gray-300"}`}
                >
                  Technology Silo
                </button>
                <button
                  onClick={() => {
                    setSelectedSilo("Digital Marketing");
                    const mktSvc = services.find(s => s.silo === "Digital Marketing");
                    if (mktSvc) setSelectedServiceId(mktSvc.id);
                  }}
                  className={`px-6 py-3 rounded-md text-xs font-mono font-bold uppercase tracking-wider transition-all border cursor-pointer ${selectedSilo === "Digital Marketing" ? "bg-[#FBBF24] border-[#FBBF24] text-gray-900 shadow-md" : "bg-white border-gray-200 text-gray-500 hover:text-black hover:border-gray-300"}`}
                >
                  Digital Marketing Silo
                </button>
              </div>
            </div>

            {/* Interactive Grid: Left index, Right deep dive */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Nav index cards */}
              <div className="lg:col-span-5 space-y-3">
                <div className="text-[10px] text-[#D97706] font-mono tracking-widest font-bold pb-2 border-b border-gray-200 uppercase">
                  Available Systems ({services.filter(s => s.silo === selectedSilo).length})
                </div>
                
                <motion.div 
                  key={selectedSilo}
                  className="space-y-2.5"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.08,
                      }
                    }
                  }}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                >
                  {services.filter(s => s.silo === selectedSilo).map((s) => {
                    const isSelected = s.id === selectedServiceId;
                    return (
                      <motion.button
                        key={s.id}
                        variants={{
                          hidden: { opacity: 0, y: 15 },
                          visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
                        }}
                        onClick={() => setSelectedServiceId(s.id)}
                        className={`w-full text-left p-4 rounded-lg border transition-all flex items-center justify-between group cursor-pointer ${isSelected ? "bg-white border-amber-300 shadow-md ring-1 ring-amber-200" : "bg-white/60 border-gray-100 hover:border-gray-300 hover:bg-white"}`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div className={`p-2 rounded transition-colors ${isSelected ? "bg-amber-100 text-[#D97706]" : "bg-gray-100 text-gray-400 group-hover:bg-gray-200 group-hover:text-gray-700"}`}>
                            <s.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className={`font-bold text-sm ${isSelected ? "text-gray-900" : "text-gray-700 group-hover:text-gray-900"}`}>{s.title}</h3>
                            <p className="text-[11px] text-gray-400 font-mono mt-0.5 uppercase tracking-wide">{s.metrics}</p>
                          </div>
                        </div>
                        <ArrowRight className={`w-4 h-4 transition-transform ${isSelected ? "translate-x-1 text-[#D97706]" : "text-gray-300 group-hover:text-gray-400"}`} />
                      </motion.button>
                    );
                  })}
                </motion.div>
              </div>

              {/* Right Column: Interactive Deep-Dive View */}
              <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-xl border border-gray-100 shadow-lg relative min-h-[420px] flex flex-col justify-between">
                
                <div className="space-y-6">
                  
                  {/* Service Badge & Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-amber-50 rounded border border-amber-100 text-[#D97706]">
                        <activeService.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[9px] font-mono text-[#D97706] tracking-widest font-bold uppercase">
                          ALPHAEDGES • {activeService.silo.toUpperCase()} SILO
                        </span>
                        <h3 className="text-2xl font-black text-gray-900 mt-0.5">{activeService.title}</h3>
                      </div>
                    </div>
                    
                    <div className="px-3 py-1 bg-emerald-50 rounded-full border border-emerald-100 text-emerald-700 font-mono text-[10px] font-bold text-center shrink-0">
                      {activeService.metrics}
                    </div>
                  </div>

                  {/* Deep content */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest font-bold">Deep Operational Overview</h4>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      {activeService.fullDesc}
                    </p>
                  </div>

                  {/* Tech Stack / Tool list */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest font-bold">Engine Stack & Integration Nodes</h4>
                    <div className="flex flex-wrap gap-2">
                      {activeService.techs.map((tech, index) => (
                        <span 
                          key={index} 
                          className="px-2.5 py-1 rounded bg-gray-50 border border-gray-200 text-gray-600 font-mono text-[10px] font-bold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Instant inquiry node link */}
                <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <div className="text-[10px] font-mono text-gray-400 uppercase tracking-wide">Target Outcome</div>
                    <div className="text-xs font-bold text-gray-800">Optimize acquisition channels immediately</div>
                  </div>
                  
                  <button
                    onClick={() => {
                      setLeadForm(prev => ({
                        ...prev,
                        silo: activeService.silo,
                        service: activeService.title,
                        message: `I would like to inquire about your high-performance ${activeService.title} services for my business.`
                      }));
                      scrollTo(contactRef);
                    }}
                    className="w-full sm:w-auto px-5 py-3 rounded bg-[#FBBF24] hover:bg-[#F59E0B] text-gray-900 text-xs font-mono font-bold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer border border-[#F59E0B]/25"
                  >
                    <span>Inquire About This Silo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* --- SECTION: INTERACTIVE ROI & GROWTH ESTIMATOR (VALUE ADDED) --- */}
        <section 
          ref={calculatorRef}
          id="roi-calculator" 
          className="py-24 bg-white border-b border-gray-100 px-4 sm:px-6 lg:px-8 text-left"
        >
          <div className="max-w-7xl mx-auto">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Explainer */}
              <div className="lg:col-span-5 space-y-6">
                <span className="text-xs text-[#D97706] font-mono tracking-widest uppercase bg-amber-50 px-3 py-1 rounded border border-amber-200 inline-block font-extrabold">
                  Interactive Estimator
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold font-sans text-gray-900 tracking-tight">
                  Calculate Your Untapped Organic and Ad Revenue
                </h2>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  Slow page loads and poorly optimized landing pages cause prospective buyers to drop off. Slide the variables below to simulate how Alphaedges' React speed engineering and targeted digital campaigns can capture lost revenue.
                </p>
                
                <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 space-y-2">
                  <h4 className="text-xs font-mono font-bold text-[#D97706] uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4" />
                    <span>The Conversion Guarantee</span>
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    By migrating websites off bulky platforms to React structures, average search indexes rise, and mobile conversion rates increase on average from **1.2% to 4.1%**.
                  </p>
                </div>
              </div>

              {/* Right Column: Calculator Tool */}
              <div className="lg:col-span-7 bg-gray-50 p-6 sm:p-8 rounded-xl border border-gray-200/60 shadow-md">
                <div className="space-y-6">
                  
                  {/* Slider 1: Traffic */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono font-bold text-gray-700">
                      <span className="uppercase tracking-wider">Estimated Monthly Traffic (Visits)</span>
                      <span className="text-amber-700">{currentTraffic.toLocaleString()} Visits</span>
                    </div>
                    <input 
                      type="range" 
                      min="1000" 
                      max="100000" 
                      step="1000"
                      value={currentTraffic}
                      onChange={(e) => setCurrentTraffic(parseInt(e.target.value))}
                      className="w-full accent-[#D97706] bg-gray-200 h-2 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[9px] text-gray-400 font-mono">
                      <span>1,000</span>
                      <span>100,000</span>
                    </div>
                  </div>

                  {/* Slider 2: Average Ticket */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono font-bold text-gray-700">
                      <span className="uppercase tracking-wider">Average Deal Ticket / Order (INR)</span>
                      <span className="text-amber-700">₹{avgOrderValue.toLocaleString("en-IN")}</span>
                    </div>
                    <input 
                      type="range" 
                      min="500" 
                      max="50000" 
                      step="500"
                      value={avgOrderValue}
                      onChange={(e) => setAvgOrderValue(parseInt(e.target.value))}
                      className="w-full accent-[#D97706] bg-gray-200 h-2 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[9px] text-gray-400 font-mono">
                      <span>₹500</span>
                      <span>₹50,000</span>
                    </div>
                  </div>

                  {/* Slider 3: Ad Spend */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono font-bold text-gray-700">
                      <span className="uppercase tracking-wider">Simulated Monthly Ad Budget (INR)</span>
                      <span className="text-amber-700">₹{budget.toLocaleString("en-IN")}</span>
                    </div>
                    <input 
                      type="range" 
                      min="5000" 
                      max="200000" 
                      step="5000"
                      value={budget}
                      onChange={(e) => setBudget(parseInt(e.target.value))}
                      className="w-full accent-[#D97706] bg-gray-200 h-2 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[9px] text-gray-400 font-mono">
                      <span>₹5,000</span>
                      <span>₹2,000,000</span>
                    </div>
                  </div>

                  {/* Output Board */}
                  <div className="p-4 rounded-lg bg-white border border-amber-200/80 shadow-inner space-y-4">
                    <div className="text-[10px] font-mono tracking-widest text-[#D97706] font-bold uppercase pb-2 border-b border-amber-100">
                      Projected Scaled Yield Analysis
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Organic Growth Column */}
                      <div className="p-3 rounded bg-amber-50/50 border border-amber-100/50 space-y-1">
                        <div className="text-[9px] text-gray-500 uppercase font-mono tracking-wider">React Speed & SEO Boost</div>
                        <div className="text-lg font-black text-[#D97706]">+₹{growthMultiplier}</div>
                        <div className="text-[9px] text-gray-500">Untapped Monthly Revenue</div>
                      </div>

                      {/* Campaign ROI Column */}
                      <div className="p-3 rounded bg-amber-50/50 border border-amber-100/50 space-y-1">
                        <div className="text-[9px] text-gray-500 uppercase font-mono tracking-wider">Ad Campaign Conversion (3.6x ROAS)</div>
                        <div className="text-lg font-black text-emerald-600">₹{simulatedAdRevenue.toLocaleString("en-IN")}</div>
                        <div className="text-[9px] text-gray-500">Projected Pipeline Yield</div>
                      </div>

                    </div>
                  </div>

                </div>
              </div>

            </div>

          </div>
        </section>

        {/* --- SECTION: INSTANT KNOWLEDGE BASE (TECHNICAL FAQS) --- */}
        <section 
          ref={faqRef}
          id="faq-section" 
          className="py-24 bg-gray-50 border-b border-gray-100 px-4 sm:px-6 lg:px-8 text-left"
        >
          <div className="max-w-4xl mx-auto">
            
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs text-[#D97706] font-mono tracking-widest uppercase bg-amber-100/40 px-3 py-1 rounded border border-amber-200 inline-block font-extrabold">
                Instant Knowledge Base
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-sans text-gray-900 tracking-tight mt-4">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600 text-sm mt-3">
                Everything you need to verify about our custom website development, targeted paid ad loops, and Local SEO services in Coimbatore.
              </p>
            </div>

            {/* FAQ Accordion List */}
            <div className="space-y-4">
              {faqs.map((faq) => {
                const isOpen = activeFaq === faq.id;
                return (
                  <div 
                    key={faq.id}
                    className="bg-white border border-gray-200 rounded-lg overflow-hidden transition-all hover:shadow-md"
                  >
                    <button 
                      onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                      className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none group cursor-pointer"
                    >
                      <span className="text-gray-900 font-bold font-sans text-sm sm:text-base group-hover:text-amber-700 transition-colors">
                        {faq.question}
                      </span>
                      <span className={`shrink-0 p-1.5 rounded-full border transition-all duration-300 ${isOpen ? "bg-amber-100 border-amber-200 rotate-180 text-[#D97706]" : "bg-gray-50 border-gray-100 text-gray-400"}`}>
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-1 text-gray-600 text-xs sm:text-sm leading-relaxed border-t border-gray-100">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* --- SECTION: CONTACT & LOCATION COMMAND CENTER --- */}
        <section 
          ref={contactRef}
          id="contact-section" 
          className="py-24 bg-white px-4 sm:px-6 lg:px-8 text-left relative overflow-hidden"
        >
          <div className="max-w-7xl mx-auto relative z-10">
            
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs text-[#D97706] font-mono tracking-widest uppercase bg-amber-50 px-3 py-1 rounded border border-amber-200 inline-block font-extrabold">
                Get in Touch
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-sans text-gray-900 tracking-tight mt-4">
                Let's Engineer Your Digital Growth Pipeline
              </h2>
              <p className="text-gray-600 text-sm mt-3">
                Reach out to our Coimbatore headquarters. Speak directly with a software architect or ad specialist to construct your custom growth project.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              
              {/* Left Side: Headquarters Details & Map Mockup */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
                
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-gray-900 uppercase font-mono tracking-wider border-b border-gray-100 pb-3">Coimbatore Headquarters</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Our principal engineering office is located in Ganapathy, Coimbatore. We operate regionally, providing local scaling brands and global corporations with high-velocity web engineering and campaigns.
                  </p>

                  {/* Direct Info blocks */}
                  <div className="space-y-4 pt-2">
                    
                    <div className="p-4 rounded-lg bg-gray-50 border border-gray-200/60 flex items-start gap-4">
                      <div className="p-2.5 bg-amber-50 rounded text-[#D97706]">
                        <MapPin className="w-5 h-5 shrink-0" />
                      </div>
                      <div>
                        <h4 className="text-gray-900 font-mono text-xs uppercase tracking-wider font-extrabold">Office Location Address</h4>
                        <p className="text-gray-600 text-xs sm:text-sm mt-1">Sivasakthi Colony, Ganapathy, Coimbatore, Tamil Nadu 641044</p>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-gray-50 border border-gray-200/60 flex items-start gap-4">
                      <div className="p-2.5 bg-amber-50 rounded text-[#D97706]">
                        <Phone className="w-5 h-5 shrink-0" />
                      </div>
                      <div>
                        <h4 className="text-gray-900 font-mono text-xs uppercase tracking-wider font-extrabold">Direct Voice Line</h4>
                        <a href="tel:08489731290" className="text-gray-600 hover:text-amber-700 text-xs sm:text-sm mt-1 block font-bold transition-colors">084897 31290</a>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-gray-50 border border-gray-200/60 flex items-start gap-4">
                      <div className="p-2.5 bg-amber-50 rounded text-[#D97706]">
                        <Mail className="w-5 h-5 shrink-0" />
                      </div>
                      <div>
                        <h4 className="text-gray-900 font-mono text-xs uppercase tracking-wider font-extrabold">Inbound Email Node</h4>
                        <a href="mailto:info@alphaedges.com" className="text-gray-600 hover:text-amber-700 text-xs sm:text-sm mt-1 block font-bold transition-colors">info@alphaedges.com</a>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Sleek map mockup */}
                <div className="p-4 rounded-lg bg-amber-50/50 border border-amber-200 text-gray-800 relative overflow-hidden min-h-[140px] flex flex-col justify-between">
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D97706_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
                  <div className="flex items-center justify-between z-10">
                    <span className="text-[9px] font-mono text-[#D97706] tracking-widest font-bold uppercase">Node Map coordinates</span>
                    <span className="text-[9px] font-mono text-gray-500">11.0168° N, 76.9558° E</span>
                  </div>
                  
                  <div className="py-2 z-10">
                    <div className="text-sm font-bold flex items-center gap-1.5 text-gray-900">
                      <MapPin className="w-4 h-4 text-[#D97706] animate-bounce" />
                      <span>Ganapathy, Coimbatore Core Node</span>
                    </div>
                    <p className="text-[10px] text-gray-600 mt-0.5">Connecting Tamil Nadu enterprises to global digital pipelines.</p>
                  </div>
                  
                  <div className="text-[9px] text-gray-500 font-mono z-10 border-t border-amber-200/50 pt-1">
                    ENGINEERING OFFICE • ACTIVE DISPATCH
                  </div>
                </div>

              </div>

              {/* Right Side: High-Performance B2B Lead Capture Form */}
              <div className="lg:col-span-7 bg-gray-50 p-6 sm:p-8 rounded-xl border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 uppercase font-mono tracking-wider border-b border-gray-200 pb-3 mb-6">Launch Your Consultation Request</h3>
                
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-600">Your Full Name *</label>
                      <input 
                        type="text" 
                        required
                        value={leadForm.name}
                        onChange={(e) => setLeadForm(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded border border-gray-200 focus:border-[#FBBF24] focus:ring-1 focus:ring-[#FBBF24] outline-none bg-white text-gray-800 text-xs sm:text-sm font-sans"
                      />
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-600">Company Name</label>
                      <input 
                        type="text" 
                        value={leadForm.company}
                        onChange={(e) => setLeadForm(prev => ({ ...prev, company: e.target.value }))}
                        placeholder="Enterprise India Ltd."
                        className="w-full px-4 py-3 rounded border border-gray-200 focus:border-[#FBBF24] focus:ring-1 focus:ring-[#FBBF24] outline-none bg-white text-gray-800 text-xs sm:text-sm font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-600">Voice Connection (Phone) *</label>
                      <input 
                        type="tel" 
                        required
                        value={leadForm.phone}
                        onChange={(e) => setLeadForm(prev => ({ ...prev, phone: e.target.value }))}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded border border-gray-200 focus:border-[#FBBF24] focus:ring-1 focus:ring-[#FBBF24] outline-none bg-white text-gray-800 text-xs sm:text-sm font-sans"
                      />
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-600">Inbound Email Node *</label>
                      <input 
                        type="email" 
                        required
                        value={leadForm.email}
                        onChange={(e) => setLeadForm(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="john@enterprise.com"
                        className="w-full px-4 py-3 rounded border border-gray-200 focus:border-[#FBBF24] focus:ring-1 focus:ring-[#FBBF24] outline-none bg-white text-gray-800 text-xs sm:text-sm font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-600">Target Silo</label>
                      <select 
                        value={leadForm.silo}
                        onChange={(e) => setLeadForm(prev => ({ ...prev, silo: e.target.value, service: services.find(s => s.silo === e.target.value)?.title || "Website Development" }))}
                        className="w-full px-4 py-3 rounded border border-gray-200 focus:border-[#FBBF24] focus:ring-1 focus:ring-[#FBBF24] outline-none bg-white text-gray-800 text-xs sm:text-sm font-sans cursor-pointer"
                      >
                        <option value="Technology">Technology Silo</option>
                        <option value="Digital Marketing">Digital Campaign Silo</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-600">Required Service Node</label>
                      <select 
                        value={leadForm.service}
                        onChange={(e) => setLeadForm(prev => ({ ...prev, service: e.target.value }))}
                        className="w-full px-4 py-3 rounded border border-gray-200 focus:border-[#FBBF24] focus:ring-1 focus:ring-[#FBBF24] outline-none bg-white text-gray-800 text-xs sm:text-sm font-sans cursor-pointer"
                      >
                        {services.filter(s => s.silo === leadForm.silo).map(s => (
                          <option key={s.id} value={s.title}>{s.title}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-600">Detailed Message / Project Goals</label>
                    <textarea 
                      rows={4}
                      value={leadForm.message}
                      onChange={(e) => setLeadForm(prev => ({ ...prev, message: e.target.value }))}
                      placeholder="Outline your target goals (e.g. migrate current WordPress site to custom React architecture, run high-converting search campaigns...)"
                      className="w-full px-4 py-3 rounded border border-gray-200 focus:border-[#FBBF24] focus:ring-1 focus:ring-[#FBBF24] outline-none bg-white text-gray-800 text-xs sm:text-sm font-sans resize-none"
                    />
                  </div>

                  {/* Submission Status Alerts */}
                  <AnimatePresence mode="wait">
                    {formSuccess ? (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono space-y-1 text-left"
                      >
                        <div className="font-bold flex items-center gap-1.5">
                          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>CONSULTATION INITIATED [SUCCESS]</span>
                        </div>
                        <p>We have captured your dispatch. A senior Alphaedges solution architect based in Coimbatore will voice call you in under 12 hours.</p>
                      </motion.div>
                    ) : (
                      <button 
                        type="submit"
                        className="w-full py-4 rounded bg-[#FBBF24] hover:bg-[#F59E0B] text-gray-900 font-mono font-bold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 shadow-sm hover:shadow-md cursor-pointer border border-[#F59E0B]/20"
                        id="submit-lead-btn"
                      >
                        <Send className="w-4 h-4 stroke-[2.5]" />
                        <span>Send Consultation Request</span>
                      </button>
                    )}
                  </AnimatePresence>

                </form>
              </div>

            </div>

          </div>
        </section>

          </motion.main>
        ) : (
          <div className="relative z-10">
            {currentPath === "/services/technology/mobile-application" && <div key="mobile"><MobileApplication onNavigate={navigateTo} /></div>}
            {currentPath === "/services/technology/custom-application" && <div key="custom"><CustomApplication onNavigate={navigateTo} /></div>}
            {currentPath === "/services/technology/e-commerce-application" && <div key="ecommerce"><ECommerceApplication onNavigate={navigateTo} /></div>}
            {currentPath === "/services/digital-marketing/personal-branding" && <div key="branding"><PersonalBranding onNavigate={navigateTo} /></div>}
            {currentPath === "/services/digital-marketing/social-media-management" && <div key="social"><SocialMediaManagement onNavigate={navigateTo} /></div>}
            {currentPath === "/services/digital-marketing/search-engine-optimization" && <div key="seo"><SearchEngineOptimization onNavigate={navigateTo} /></div>}
            {currentPath === "/services/digital-marketing/email-marketing" && <div key="email"><EmailMarketing onNavigate={navigateTo} /></div>}
            {currentPath === "/services/digital-marketing/whatsapp-marketing" && <div key="whatsapp"><WhatsAppMarketing onNavigate={navigateTo} /></div>}
            {currentPath === "/services/digital-marketing/sms-marketing" && <div key="sms"><SmsMarketing onNavigate={navigateTo} /></div>}
            {currentPath === "/services/digital-marketing/product-growth-marketing" && <div key="growth"><ProductGrowthMarketing onNavigate={navigateTo} /></div>}
            {currentPath === "/case-studies" && <div key="casestudies"><CaseStudies onNavigate={navigateTo} /></div>}
            {currentPath === "/blogs" && <div key="blogs"><Blogs onNavigate={navigateTo} /></div>}
            {currentPath === "/privacy-policy" && <div key="privacy"><PrivacyPolicy onNavigate={navigateTo} /></div>}
            {currentPath === "/terms-of-service" && <div key="terms"><TermsOfService onNavigate={navigateTo} /></div>}
          </div>
        )}
      </AnimatePresence>

      {/* --- PREMIUM COMPREHENSIVE FOOTER WITH FULL SITEMAP --- */}
      <footer className="bg-white text-gray-500 font-sans border-t border-amber-200/60 pt-16 pb-8 text-left relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-12 border-b border-gray-100">
            
            {/* Column 1: Brand & Bio */}
            <div className="lg:col-span-2 space-y-4">
              <span className="text-xl font-black text-gray-900 tracking-tighter">
                ALPHAEDGES<span className="text-[#FBBF24]">.</span>
              </span>
              <p className="text-xs text-gray-600 leading-relaxed max-w-sm">
                Transforming enterprise operations through pristine code and scaling revenues through data-driven campaigns. Sivasakthi Colony, Ganapathy, Coimbatore, Tamil Nadu 641044.
              </p>
              
              <div className="space-y-1.5 pt-2 font-mono text-[10px]">
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-3.5 h-3.5 text-[#D97706]" />
                  <a href="tel:08489731290" className="hover:text-amber-600 transition-colors">084897 31290</a>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="w-3.5 h-3.5 text-[#D97706]" />
                  <a href="mailto:info@alphaedges.com" className="hover:text-amber-600 transition-colors">info@alphaedges.com</a>
                </div>
              </div>
            </div>

            {/* Column 2: Tech Silo Links */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-gray-900 font-extrabold border-l-2 border-[#FBBF24] pl-2">Technology Silo</h4>
              <ul className="space-y-2 text-xs">
                {services.filter(s => s.silo === "Technology").map(s => (
                  <li key={s.id}>
                    <button 
                      onClick={() => handleServiceSelect(s.id, "Technology")}
                      className="hover:text-amber-600 transition-colors cursor-pointer text-left focus:outline-none"
                    >
                      {s.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Growth Marketing Silo Links */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-gray-900 font-extrabold border-l-2 border-[#FBBF24] pl-2">Growth Silo</h4>
              <ul className="space-y-2 text-xs">
                {services.filter(s => s.silo === "Digital Marketing").map(s => (
                  <li key={s.id}>
                    <button 
                      onClick={() => handleServiceSelect(s.id, "Digital Marketing")}
                      className="hover:text-amber-600 transition-colors cursor-pointer text-left focus:outline-none"
                    >
                      {s.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Foundation (Corporate Navigation) */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-gray-900 font-extrabold border-l-2 border-[#FBBF24] pl-2">Foundation</h4>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => navigateTo("/")} className="hover:text-amber-600 transition-colors cursor-pointer text-left focus:outline-none">Home Core</button></li>
                <li><button onClick={() => scrollTo(aboutRef, "about-section")} className="hover:text-amber-600 transition-colors cursor-pointer text-left focus:outline-none">About Agency</button></li>
                <li><button onClick={() => scrollTo(servicesRef, "services-hub-section")} className="hover:text-amber-600 transition-colors cursor-pointer text-left focus:outline-none">Service Explorers</button></li>
                <li><button onClick={() => scrollTo(calculatorRef, "roi-calculator")} className="hover:text-amber-600 transition-colors cursor-pointer text-left focus:outline-none">ROI Calculator</button></li>
                <li><button onClick={() => navigateTo("/case-studies")} className="hover:text-amber-600 transition-colors cursor-pointer text-left focus:outline-none">Case Studies</button></li>
                <li><button onClick={() => scrollTo(contactRef, "contact-section")} className="hover:text-amber-600 transition-colors cursor-pointer text-left focus:outline-none">Contact Dispatch</button></li>
              </ul>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-gray-400 font-mono">
            <div>
              &copy; {new Date().getFullYear()} ALPHAEDGES. All rights reserved. Coimbatore, India.
            </div>
            
            <div className="flex gap-6">
              <button onClick={() => navigateTo("/privacy-policy")} className="hover:text-amber-600 transition-colors cursor-pointer focus:outline-none">Privacy Policy</button>
              <button onClick={() => navigateTo("/terms-of-service")} className="hover:text-amber-600 transition-colors cursor-pointer focus:outline-none">Terms of Service</button>
              <span className="text-[#D97706] font-bold">Node active in Tamil Nadu</span>
            </div>
          </div>

        </div>
      </footer>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="scroll-to-top"
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 p-3 rounded-full bg-[#FBBF24] hover:bg-[#F59E0B] text-gray-900 shadow-xl hover:shadow-2xl transition-all border border-amber-400/20 cursor-pointer z-50 focus:outline-none flex items-center justify-center group"
            id="scroll-to-top"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-5 h-5 stroke-[2.5] group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}

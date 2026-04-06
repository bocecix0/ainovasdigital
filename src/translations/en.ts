import { Translations } from "@/context/LanguageContext";

export const en: Translations = {
  nav: {
    services: "Services",
    portfolio: "Portfolio",
    howItWorks: "How it Works",
    contact: "Contact",
    demo: "Request Demo",
  },
  hero: {
    label: "AI & Automation Agency",
    titleStart: "Grow your business with ",
    titleItalic: "AI",
    titleEnd: ".",
    subtext: "WhatsApp automation, AI video generation, and purpose-built AI solutions. Digital systems that make a real difference for your business.",
    primaryCta: "Request Demo",
    secondaryCta: "How it Works?",
    badges: ["WhatsApp AI", "AI Video", "Automation", "Smart Assistant", "AI Render", "Chatbot"],
  },
  stats: {
    stat1: { value: "48s", label: "Demo Delivery Time" },
    stat2: { value: "24/7", label: "AI Uptime" },
    stat3: { value: "3x", label: "More Leads" },
  },
  services: {
    title: "What we do?",
    card1: {
      title: "WhatsApp AI Bot",
      desc: "24/7 seamless customer interaction, appointment and request management for all sectors. Your tireless intelligent assistant.",
      badge: "All Sectors",
      link: "See Demo →",
    },
    card2: {
      title: "AI Video Production",
      desc: "Cinematic promotional videos from construction phase to finish. Produced with Runway ML and Kling AI.",
      badge: "Real Estate & Construction",
      link: "See Examples →",
    },
    card3: {
      title: "Arsai — AI Renderings",
      desc: "Photorealistic villa renderings directly from empty land photos. Persuade clients before selling.",
      badge: "AI Renders",
      link: "How it Works →",
    },
    card4: {
      title: "AI & Workflow Automations",
      desc: "Custom generative AI operations tailored to reduce staff workload, lower costs, and accelerate your business flows.",
      badge: "Corporate Solutions",
      link: "Learn More →",
    },
  },
  howItWorks: {
    title: "How it Works?",
    step1: { title: "Tell us your needs", desc: "Write via WhatsApp or use the form." },
    step2: { title: "We prepare a Demo", desc: "Custom demo ready in 48 hours." },
    step3: { title: "We Launch", desc: "The system goes live within 5-7 business days." },
  },
  portfolio: {
    title: "Featured Work",
    projects: [
      { title: "Premium VIP Transfer", badge: "WhatsApp AI Demo" },
      { title: "Villa Construction Series", badge: "AI Video / Reels" },
      { title: "Architectural Land Render", badge: "Arsai Rendering" },
      { title: "Driving School Bot", badge: "WhatsApp Chatbot" },
    ],
    seeAll: "All Projects",
  },
  contact: {
    title: "Request a Free Demo",
    subtitle: "We prepare a custom demo for your business within 48 hours.",
    fields: {
      fullName: "Full Name",
      businessName: "Business Name",
      sector: "Sector",
      whatsapp: "WhatsApp Number",
      serviceInterest: "Service Interest",
    },
    sectors: ["Hospitality", "Real Estate", "Driving School", "Other"],
    services: ["WhatsApp AI", "AI Video", "Arsai", "All"],
    submit: "Request Demo",
    successMsg: "Thank you! We will get back to you via WhatsApp within 48 hours.",
    whatsappDirect: "Chat Now →",
  },
  footer: {
    tagline: "Grow your business with AI.",
    services: "Services",
    portfolio: "Portfolio",
    privacy: "Privacy Policy",
    copyright: "© 2025 Ainovas · Global",
  }
};

import { Zap, HardHat, Scale, Clock, Users, TrendingUp, Shield, CheckCircle, Award, Star } from 'lucide-react';

export const siteConfig = {
  // SAAS CONFIG
  saas: {
    theme: {
      primary: "bg-indigo-600 hover:bg-indigo-700",
      secondary: "bg-indigo-50",
      accent: "text-indigo-600",
      textMain: "text-gray-900",
      textLight: "text-gray-500",
      font: "font-sans",
      darkMode: false,
    },
    content: {
      logo: "FlowState.ai",
      icon: Zap,
      headline: "Manage your business, not just your schedule.",
      subhead: "The all-in-one platform for creative entrepreneurs to book, bill, and automate.",
      cta: "Start Free Trial",
      trustText: "TRUSTED BY 10,000+ INNOVATIVE TEAMS",
      // The full list for the scrolling animation
      trustLogos: ["Acme Corp", "Stripe", "GlobalTech", "Nebula", "Trio", "FoxRun", "Linear", "Vercel", "OpenAI"], 
      benefits: [
        { title: "Automated Invoicing", desc: "Get paid 2x faster with auto-reminders.", icon: Clock },
        { title: "Client Portal", desc: "Give clients a professional home base.", icon: Users },
        { title: "Analytics Dashboard", desc: "Track revenue growth in real-time.", icon: TrendingUp }
      ]
    },
    features: { activeFeature: "roiCalculator" }
  },

  // HVAC CONFIG
  hvac: {
    theme: {
      primary: "bg-red-700 hover:bg-red-800",
      secondary: "bg-slate-100",
      accent: "text-red-700",
      textMain: "text-slate-900",
      textLight: "text-slate-600",
      font: "font-sans",
      darkMode: false,
    },
    content: {
      logo: "Frontier Electric",
      icon: HardHat,
      headline: "Industrial Grade Power Solutions.",
      subhead: "Serving Avon & West Lafayette since 1998. 24/7 Emergency Response.",
      cta: "Request Service",
      trustText: "VOTED #1 ELECTRICIAN IN HENDRICKS COUNTY",
      // The full list for the scrolling animation
      trustLogos: ["★★★★★ Google Reviews", "BBB Accredited", "Angie's List", "HomeAdvisor", "Carrier Certified", "Trane Partners", "Lennox", "Yelp Elite"], 
      benefits: [
        { title: "Licensed & Insured", desc: "100% coverage for peace of mind.", icon: Shield },
        { title: "Same-Day Service", desc: "We arrive within 4 hours, guaranteed.", icon: Clock },
        { title: "Upfront Pricing", desc: "No hidden fees. Quote before we start.", icon: CheckCircle }
      ]
    },
    features: { activeFeature: "serviceMap" }
  },

  // MEDICAL CONFIG
  medical: {
    theme: {
      primary: "bg-slate-900 hover:bg-slate-800",
      secondary: "bg-slate-50",
      accent: "text-yellow-600",
      textMain: "text-slate-900",
      textLight: "text-slate-600",
      font: "font-serif",
      darkMode: false,
    },
    content: {
      logo: "Bankole & Partners",
      icon: Scale,
      headline: "Secure Your Legacy.",
      subhead: "Strategic financial planning and legal counsel for high-net-worth individuals.",
      cta: "Find an Advisor",
      trustText: "AS SEEN IN LEADING PUBLICATIONS",
      trustLogos: ["The Wall Street Journal", "Forbes", "Bloomberg", "Reuters", "Business Insider", "Inc. 5000", "TechCrunch", "Yahoo Finance"],
      benefits: [
        { title: "Fiduciary Standard", desc: "We are legally bound to act in your interest.", icon: Scale },
        { title: "Wealth Preservation", desc: "Strategies to minimize tax liability.", icon: Award },
        { title: "Legacy Planning", desc: "Ensure your assets protect future generations.", icon: Users }
      ]
    },
    features: { activeFeature: "quiz" }
  }
};
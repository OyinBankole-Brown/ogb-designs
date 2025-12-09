import React from 'react';
import { BrowserRouter as Router, Routes, Route, useParams, Navigate } from 'react-router-dom';
import { siteConfig } from './config/siteConfig';
import ServiceMap from './components/ServiceMap';
import RoiCalculator from './components/RoiCalculator';
import QuizForm from './components/QuizForm';
import TrustBar from './components/TrustBar';
import Home from './components/Home';

const DynamicLanding = () => {
  const { industry } = useParams();
  const activeKey = siteConfig[industry] ? industry : 'saas';
  const config = siteConfig[activeKey];
  const { theme, content } = config;
  const Icon = content.icon;

  // LAYOUT 1: SAAS (Centered, Modern, Gradient)
  if (activeKey === 'saas') {
    return (
      <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-indigo-50 to-white -z-10"></div>
        <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-20"></div>

        <nav className="p-6 max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 font-bold text-xl text-indigo-900"><Icon className="w-6 h-6" />{content.logo}</div>
          <button className="px-5 py-2 rounded-full bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition">Get Started</button>
        </nav>

        <header className="px-6 py-20 text-center max-w-4xl mx-auto relative">
          <div className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold mb-6 tracking-wide">V 2.0 IS LIVE</div>
          <h1 className="text-6xl md:text-7xl font-extrabold mb-6 tracking-tight text-slate-900 leading-tight">
            Manage business. <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Not just schedule.</span>
          </h1>
          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">{content.subhead}</p>
          <div className="flex justify-center gap-4">
            <button className="px-8 py-4 rounded-xl bg-slate-900 text-white font-bold hover:scale-105 transition-transform">Start Free Trial</button>
            <button className="px-8 py-4 rounded-xl bg-white border border-gray-200 text-slate-900 font-bold hover:bg-gray-50">View Demo</button>
          </div>
        </header>

        <TrustBar text="TRUSTED BY TECH GIANTS" logos={content.trustLogos} theme={theme} />

        <main className="max-w-6xl mx-auto px-6 py-24">
           {/* ROI Calculator Floating Card */}
           <div className="bg-slate-900 rounded-3xl p-1 md:p-3 shadow-2xl transform md:-rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="bg-white rounded-[20px] overflow-hidden">
                <RoiCalculator />
              </div>
           </div>
           
           {/* Grid Benefits */}
           <div className="grid md:grid-cols-3 gap-10 mt-24">
              {content.benefits.map((b, i) => { const BIcon = b.icon; return (
                <div key={i} className="text-center group">
                  <div className="w-16 h-16 mx-auto bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                    <BIcon className="w-8 h-8 text-indigo-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{b.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{b.desc}</p>
                </div>
              )})}
           </div>
        </main>
      </div>
    );
  }

  // LAYOUT 2: HVAC/TRADES (Split Screen, Urgent, Tool visible immediately)
  if (activeKey === 'hvac') {
    return (
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
        {/* Top Banner */}
        <div className="bg-red-700 text-white text-xs font-bold text-center py-2 uppercase tracking-widest">
          24/7 Emergency Service Available • Call 317-555-0123
        </div>

        <nav className="p-6 max-w-7xl mx-auto flex justify-between items-center bg-white shadow-sm sticky top-0 z-50">
          <div className="flex items-center gap-2 font-black text-2xl uppercase tracking-tighter text-slate-900">
            <Icon className="w-8 h-8 text-red-600" />{content.logo}
          </div>
          <button className="px-6 py-3 rounded bg-red-600 text-white font-bold hover:bg-red-700 uppercase tracking-wide text-sm">
            Book Now
          </button>
        </nav>

        {/* HERO: The "Split" Layout */}
        <header className="max-w-7xl mx-auto px-6 py-12 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block border-b-4 border-red-500 mb-6 pb-2 font-bold text-red-600 uppercase tracking-widest">
              Serving Avon & West Lafayette
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-6 leading-none text-slate-900">
              INDUSTRIAL GRADE <br/><span className="text-red-700">POWER SOLUTIONS.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 font-medium border-l-4 border-slate-300 pl-4">
              {content.subhead}
            </p>
            
            {/* Benefits as a Checklist */}
            <div className="space-y-4 mb-8">
              {content.benefits.map((b, i) => (
                <div key={i} className="flex items-center gap-3 font-bold text-slate-700">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-700">✓</div>
                  {b.title}
                </div>
              ))}
            </div>
          </div>

          {/* THE TOOL: Moved up to the Hero for HVAC */}
          <div className="relative z-10">
            <div className="absolute inset-0 bg-red-600 transform rotate-3 rounded-2xl shadow-xl"></div>
            <div className="relative bg-white rounded-xl shadow-2xl p-2">
              <ServiceMap />
            </div>
          </div>
        </header>

        <TrustBar text="CERTIFIED PARTNERS" logos={content.trustLogos} theme={theme} />
      </div>
    );
  }

  // LAYOUT 3: MEDICAL/HIGH-TICKET (Minimal, Serif, Left-Aligned)
  if (activeKey === 'medical') {
    return (
      <div className="min-h-screen bg-[#FDFCF8] font-serif text-slate-900">
        <nav className="p-8 max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center border-b border-slate-200">
          <div className="flex items-center gap-3 text-2xl tracking-widest uppercase">
            <Icon className="w-8 h-8 text-yellow-600" /> {content.logo}
          </div>
          <div className="flex gap-8 text-sm font-sans tracking-widest text-slate-500 mt-4 md:mt-0 uppercase">
            <a href="#" className="hover:text-slate-900">Firm</a>
            <a href="#" className="hover:text-slate-900">Services</a>
            <a href="#" className="hover:text-slate-900">Contact</a>
          </div>
        </nav>

        <header className="max-w-5xl mx-auto px-6 py-24 md:py-32">
          <p className="font-sans text-yellow-600 tracking-[0.2em] text-sm font-bold mb-6 uppercase">
            Established 2025
          </p>
          <h1 className="text-6xl md:text-7xl mb-8 leading-tight">
            Secure Your <br />
            <i className="font-serif text-slate-400">Financial</i> Legacy.
          </h1>
          <div className="w-24 h-1 bg-yellow-600 mb-10"></div>
          
          <div className="grid md:grid-cols-2 gap-16">
            <p className="text-xl text-slate-600 font-sans leading-relaxed">
              {content.subhead} We provide fiduciary guidance for high-net-worth individuals requiring complex estate management.
            </p>
            {/* Minimalist Benefit List */}
            <div className="font-sans text-sm tracking-wide text-slate-500 border-l border-slate-200 pl-8 space-y-4">
              {content.benefits.map((b, i) => (
                <div key={i} className="flex flex-col">
                  <strong className="text-slate-900 block mb-1">{b.title}</strong>
                  <span>{b.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </header>

        <section className="bg-slate-900 text-white py-24">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl mb-12 font-sans font-light">Does your estate qualify for protection?</h2>
            <div className="bg-white text-slate-900 rounded-sm p-1 shadow-2xl">
              <QuizForm />
            </div>
          </div>
        </section>

        <TrustBar text="FEATURED IN" logos={content.trustLogos} theme={theme} />
      </div>
    );
  }

  // Fallback
  return null;
};

// Main App Router
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:industry" element={<DynamicLanding />} />
      </Routes>
    </Router>
  );
}

export default App;
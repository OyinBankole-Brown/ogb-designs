import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, HardHat, Scale, Github, Linkedin, Mail } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-indigo-500 selection:text-white flex flex-col">
      
      {/* NAV / BRANDING - FORCE FULL WIDTH */}
      <nav className="w-full px-6 py-8 flex flex-col md:flex-row justify-between items-center border-b border-slate-900/50">
        
        {/* LOGO LEFT */}
        <div className="flex items-center gap-3 select-none mb-6 md:mb-0">
          <div className="w-10 h-10 bg-indigo-600 rounded-br-2xl rounded-tl-2xl flex items-center justify-center font-black text-white tracking-tighter shadow-[0_0_15px_rgba(79,70,229,0.5)]">
            OGB
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-lg tracking-widest text-white">DESIGNS</span>
            <span className="text-[10px] text-indigo-400 font-mono tracking-wider uppercase">est. 2025</span>
          </div>
        </div>

        {/* LINKS RIGHT */}
        <div className="flex gap-8 items-center">
          <a 
            href="https://github.com/OyinBankole-Brown" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-slate-400 hover:text-indigo-400 hover:scale-110 transition-all"
            aria-label="GitHub"
          >
            <Github className="w-6 h-6" />
          </a>
          
          <a 
            href="https://linkedin.com/in/bankole-brown" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-slate-400 hover:text-indigo-400 hover:scale-110 transition-all"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          
          <a 
            href="mailto:bankoleb@purdue.edu" 
            className="text-slate-400 hover:text-indigo-400 hover:scale-110 transition-all"
            aria-label="Email"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="flex-1 flex flex-col justify-center max-w-5xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-white via-slate-200 to-slate-500 bg-clip-text text-transparent leading-tight">
          Web Engineering. <br />
          <span className="text-indigo-500">Solved.</span>
        </h1>
        <p className="text-xl text-slate-400 mb-16 max-w-2xl mx-auto leading-relaxed">
          We build high-performance web applications with complex state logic and industry-specific design systems.
        </p>

        {/* ARROW DOWN INDICATOR */}
        <div className="animate-bounce mx-auto text-slate-600 mb-12">
          <ArrowRight className="w-6 h-6 rotate-90" />
        </div>
      </header>

      {/* THE DEMO GRID */}
      <main className="w-full max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* CARD 1: SAAS */}
          <Link to="/saas" className="group relative h-80 bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-indigo-500 transition-all hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(79,70,229,0.3)] flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150"></div>
            <div>
              <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-6 text-indigo-400">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">SaaS</h3>
              <p className="text-slate-400">Modern dashboard aesthetics.</p>
            </div>
            <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm uppercase tracking-wider">
              View Demo <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </div>
          </Link>

          {/* CARD 2: HVAC */}
          <Link to="/hvac" className="group relative h-80 bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-red-500 transition-all hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(239,68,68,0.3)] flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150"></div>
            <div>
              <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center mb-6 text-red-400">
                <HardHat className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">Trades</h3>
              <p className="text-slate-400">High-trust service layouts.</p>
            </div>
            <div className="flex items-center gap-2 text-red-400 font-bold text-sm uppercase tracking-wider">
              View Demo <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </div>
          </Link>

          {/* CARD 3: High Ticket */}
          <Link to="/medical" className="group relative h-80 bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-emerald-500 transition-all hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] flex flex-col justify-between overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150"></div>
            <div>
              <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-6 text-emerald-400">
                <Scale className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">High Ticket</h3>
              <p className="text-slate-400">Authority & clean typography.</p>
            </div>
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm uppercase tracking-wider">
              View Demo <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </div>
          </Link>

        </div>
      </main>

      <footer className="text-center text-slate-700 py-8 text-sm">
        &copy; 2025 OGB Designs. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
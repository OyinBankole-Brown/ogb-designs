import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Calendar } from 'lucide-react';

const QuizForm = () => {
  const [step, setStep] = useState(1);
  const nextStep = () => setStep(step + 1);

  return (
    <div className="w-full max-w-lg mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
      <div className="bg-slate-50 p-4 border-b border-slate-100 flex justify-between"><span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Step {step} of 3</span><div className="flex gap-1">{[1, 2, 3].map((num) => (<div key={num} className={`h-1.5 w-8 rounded-full ${step >= num ? 'bg-slate-800' : 'bg-slate-200'}`} />))}</div></div>
      <div className="p-8 min-h-[320px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-6">How can we help?</h3>
              {['Tax Planning', 'Legal Defense', 'Wealth Mgmt'].map((opt) => (<button key={opt} onClick={nextStep} className="w-full text-left p-4 mb-3 rounded-xl border border-slate-200 hover:bg-slate-50 flex justify-between group"><span className="font-medium text-slate-700">{opt}</span><ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100" /></button>))}
            </motion.div>
          )}
          {step === 2 && (
            <motion.div key="2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
               <button onClick={() => setStep(1)} className="text-sm text-slate-400 mb-4 flex items-center gap-1"><ArrowLeft className="w-3 h-3" /> Back</button>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-6">How soon?</h3>
              <div className="grid grid-cols-2 gap-3">{['ASAP', '1 Month', '3 Months', 'Not Sure'].map((t) => (<button key={t} onClick={nextStep} className="p-4 rounded-xl border border-slate-200 hover:bg-slate-800 hover:text-white transition-all text-center font-medium text-slate-600">{t}</button>))}</div>
            </motion.div>
          )}
          {step === 3 && (
            <motion.div key="3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"><Calendar className="w-8 h-8 text-green-700" /></div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">You qualify.</h3>
              <p className="text-slate-500 mb-8">One of our senior partners will review your case.</p>
              <button className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800">Request Call Back</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
export default QuizForm;
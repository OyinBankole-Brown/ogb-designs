import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Users, Clock, ArrowRight } from 'lucide-react';

const RoiCalculator = () => {
  const [employees, setEmployees] = useState(10);
  const [hoursSaved, setHoursSaved] = useState(5);
  const [hourlyRate, setHourlyRate] = useState(40);

  const annualSavings = employees * hoursSaved * hourlyRate * 52;

  const formatMoney = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
      <div className="p-8 md:w-1/2 bg-gray-50 border-r border-gray-100">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Calculate ROI</h3>
        <div className="space-y-6">
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-600 mb-2"><Users className="w-4 h-4" /> Team Size: <span className="text-indigo-600">{employees}</span></label>
            <input type="range" min="1" max="100" value={employees} onChange={(e) => setEmployees(Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
          </div>
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-600 mb-2"><Clock className="w-4 h-4" /> Hours Saved/Week: <span className="text-indigo-600">{hoursSaved}</span></label>
            <input type="range" min="1" max="20" value={hoursSaved} onChange={(e) => setHoursSaved(Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
          </div>
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-600 mb-2"><DollarSign className="w-4 h-4" /> Hourly Rate: <span className="text-indigo-600">${hourlyRate}</span></label>
            <input type="range" min="15" max="200" step="5" value={hourlyRate} onChange={(e) => setHourlyRate(Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
          </div>
        </div>
      </div>
      <div className="p-8 md:w-1/2 bg-indigo-600 text-white flex flex-col justify-center relative overflow-hidden">
        <p className="text-indigo-200 text-sm uppercase tracking-wider font-semibold mb-2">Estimated Annual Savings</p>
        <motion.h2 key={annualSavings} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-5xl font-bold mb-2">{formatMoney(annualSavings)}</motion.h2>
        <button className="mt-8 bg-white text-indigo-700 font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 hover:bg-indigo-50 transition-colors shadow-lg">Start Saving Today <ArrowRight className="w-4 h-4" /></button>
      </div>
    </div>
  );
};
export default RoiCalculator;
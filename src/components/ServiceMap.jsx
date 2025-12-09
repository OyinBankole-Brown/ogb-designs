import React, { useState } from 'react';
import { MapPin, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ServiceMap = () => {
  const [zip, setZip] = useState('');
  const [status, setStatus] = useState('idle');
  const servicedZips = ['46123', '46234', '47906', '47907']; 

 const checkAvailability = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      // Call your new Vercel Backend
      const response = await fetch('/api/check-zip', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ zip }),
      });

      const data = await response.json();

      if (data.available) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Backend Error:', error);
      setStatus('error');
    }
  };
  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
      <div className="bg-slate-900 p-4 flex items-center gap-2 text-white"><MapPin className="w-5 h-5 text-red-500" /><h3 className="font-bold tracking-wide">SERVICE AREA CHECKER</h3></div>
      <div className="p-6">
        <p className="text-sm text-gray-500 mb-4">Enter Zip Code to verify availability.</p>
        <form onSubmit={checkAvailability} className="flex gap-2 mb-6">
          <input type="text" maxLength="5" placeholder="Ex: 46123" value={zip} onChange={(e) => setZip(e.target.value.replace(/\D/g, ''))} className="flex-1 border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-red-600 focus:outline-none font-mono text-lg" />
          <button disabled={status === 'loading' || zip.length < 5} className="bg-red-700 hover:bg-red-800 disabled:opacity-50 text-white font-bold px-6 py-2 rounded-lg transition-colors flex items-center justify-center min-w-[100px]">{status === 'loading' ? <Loader2 className="animate-spin" /> : 'CHECK'}</button>
        </form>
        <AnimatePresence mode='wait'>
          {status === 'success' && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-green-50 border border-green-200 rounded-lg p-4 flex gap-3"><CheckCircle className="text-green-600 w-6 h-6" /><div><h4 className="font-bold text-green-800">Coverage Confirmed</h4><p className="text-sm text-green-700">Technician available tomorrow.</p></div></motion.div>}
          {status === 'error' && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex gap-3"><XCircle className="text-gray-500 w-6 h-6" /><div><h4 className="font-bold text-gray-800">Outside Service Zone</h4><p className="text-sm text-gray-600">No coverage in {zip} yet.</p></div></motion.div>}
        </AnimatePresence>
      </div>
    </div>
  );
};
export default ServiceMap;
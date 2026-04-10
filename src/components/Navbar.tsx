import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-3 flex justify-between items-center">
      <motion.div 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2"
      >
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-indigo-200 shadow-lg">
          <span className="text-white font-black text-sm">AK</span>
        </div>
        <span className="font-black text-base tracking-tighter uppercase hidden sm:block text-slate-900">Archive Knowledge</span>
      </motion.div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-4 font-bold text-[10px] uppercase tracking-widest text-slate-500">
          <a href="#" className="hover:text-indigo-600 transition-colors">Index</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">About</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Contact</a>
        </div>
        <button className="px-4 py-1.5 bg-slate-900 text-white font-bold text-[10px] uppercase tracking-widest rounded-full hover:bg-indigo-600 transition-colors">
          Menu
        </button>
      </div>
    </nav>
  );
}

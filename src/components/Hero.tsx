import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-24 pb-16 px-6 md:px-12 bg-indigo-600 border-b border-indigo-700 min-h-[60vh] flex flex-col justify-center">
      <div className="max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-indigo-200 mb-4 block">01 / INTRODUCTION</span>
          <h1 className="text-5xl md:text-7xl font-black uppercase leading-[0.9] tracking-tighter mb-8 text-white">
            Curate Your <br /> <span className="text-indigo-200">Digital</span> <br /> Workflow
          </h1>
          
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
            <p className="max-w-md text-base md:text-lg font-medium leading-relaxed text-indigo-100">
              AK is a systematic collection of thoughts and tasks designed for the modern creative. Organize your life with minimal effort.
            </p>
            
            <motion.a 
              href="#tasks"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full bg-white text-indigo-600 font-bold text-sm uppercase tracking-widest hover:bg-indigo-50 transition-colors shadow-lg"
            >
              Get Started
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

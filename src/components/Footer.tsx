export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-lg">AK</span>
              </div>
              <span className="font-black text-xl tracking-tighter uppercase">Archive Knowledge</span>
            </div>
            <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
              Building the future of digital organization through minimal design and systematic thinking.
            </p>
          </div>

          <div>
            <h4 className="font-black text-[10px] uppercase tracking-widest text-indigo-400 mb-6">Navigation</h4>
            <ul className="space-y-3 font-bold text-[11px] uppercase text-slate-300">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Index</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">About</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-[10px] uppercase tracking-widest text-indigo-400 mb-6">Social</h4>
            <ul className="space-y-3 font-bold text-[11px] uppercase text-slate-300">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">GitHub</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] font-bold tracking-widest uppercase text-slate-500">
          <span>© 2026 AK ARCHIVE KNOWLEDGE. ALL RIGHTS RESERVED.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

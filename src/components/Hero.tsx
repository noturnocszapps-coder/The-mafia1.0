import { motion } from 'motion/react';
import { Instagram, Download, Play, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-black">
      {/* Cinematic Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/40 via-brand-black/20 to-brand-black z-10" />
        <div className="absolute inset-0 bg-brand-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop" 
          className="w-full h-full object-cover scale-110 animate-pulse-slow"
          alt="Stage energy"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Dynamic Light Effects */}
      <div className="absolute top-0 left-1/4 w-1/2 h-full bg-brand-accent/10 blur-[150px] -rotate-12 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-1/2 h-full bg-brand-accent/5 blur-[150px] rotate-12 pointer-events-none" />
      <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none" />

      <div className="relative z-20 max-w-7xl mx-auto px-6 pt-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <span className="inline-block px-6 py-2 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-[10px] font-black tracking-[0.5em] uppercase mb-12">
            The Stage is Waiting
          </span>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-7xl md:text-[12rem] font-display font-black leading-[0.85] tracking-tighter text-white mb-8"
          >
            THE <span className="text-white/10">MÁFIA</span>.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl md:text-3xl font-display font-medium text-white/60 max-w-4xl mx-auto leading-tight mb-16"
          >
            O palco acende, a pista responde. <br className="hidden md:block" />
            <span className="text-white">THE MÁFIA</span> assume o controle da noite.
          </motion.p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <motion.a 
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139, 92, 246, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            href="#contato" 
            className="group relative px-12 py-5 bg-brand-accent text-white font-black rounded-full text-xs tracking-[0.3em] uppercase overflow-hidden transition-all"
          >
            <span className="relative z-10">Contratar Show</span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <span className="absolute inset-0 flex items-center justify-center text-brand-accent font-black opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">Contratar Show</span>
          </motion.a>
          
          <div className="flex items-center gap-4">
            <motion.a 
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
              whileTap={{ scale: 0.95 }}
              href="https://www.instagram.com/mafiadjsoficial" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-5 bg-white/5 border border-white/10 text-white font-black rounded-full text-xs tracking-[0.3em] uppercase transition-all flex items-center gap-3"
            >
              <Instagram size={16} />
              Instagram
            </motion.a>
            
            <motion.a 
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
              whileTap={{ scale: 0.95 }}
              href="#midia-kit" 
              className="px-8 py-5 bg-white/5 border border-white/10 text-white font-black rounded-full text-xs tracking-[0.3em] uppercase transition-all flex items-center gap-3"
            >
              <Download size={16} />
              Mídia Kit
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Performance Marquee */}
      <div className="absolute bottom-0 left-0 w-full bg-brand-graphite/50 backdrop-blur-md border-t border-white/5 py-6 overflow-hidden whitespace-nowrap z-30">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="inline-block"
        >
          {[1, 2, 3, 4, 5].map((i) => (
            <span key={i} className="text-[10px] font-black tracking-[0.5em] text-white/20 uppercase mx-12">
              • High Energy Performance • Sold Out Shows • Megalodon Booking • Premium Experience • Stage Presence •
            </span>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 text-white/20 z-40"
      >
        <ChevronDown size={32} className="animate-bounce" />
      </motion.div>
    </section>
  );
}

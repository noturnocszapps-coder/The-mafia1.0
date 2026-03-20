import { motion } from 'motion/react';
import { Play, Volume2 } from 'lucide-react';

export default function VideoHighlight() {
  return (
    <section className="py-32 px-6 bg-brand-black relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-[0.02] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="h-px w-12 bg-brand-accent" />
              <span className="text-brand-accent font-black tracking-[0.4em] uppercase text-xs">Live Experience</span>
            </div>
            
            <h2 className="text-5xl md:text-8xl font-display font-black mb-8 leading-none tracking-tighter">
              A ENERGIA <span className="text-white/10">REAL</span>.
            </h2>
            
            <p className="text-xl text-white/60 mb-12 leading-relaxed font-medium">
              Não é apenas música. É uma conexão visceral entre o palco e a pista. Assista ao THE MÁFIA em ação e sinta a atmosfera que domina os melhores eventos.
            </p>
            
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-12 h-12 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-accent">
                  <Volume2 size={20} />
                </div>
                <div>
                  <h4 className="font-display font-black text-white uppercase tracking-widest text-sm">Som de Alta Fidelidade</h4>
                  <p className="text-white/40 text-xs font-medium">Produção sonora impecável para grandes arenas.</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-12 h-12 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-accent">
                  <Play size={20} />
                </div>
                <div>
                  <h4 className="font-display font-black text-white uppercase tracking-widest text-sm">Performance Visual</h4>
                  <p className="text-white/40 text-xs font-medium">Sincronismo perfeito entre luz, LED e música.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-[9/16] md:aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl group cursor-pointer"
          >
            <img 
              src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=2070&auto=format&fit=crop" 
              className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              alt="Video thumbnail"
              referrerPolicy="no-referrer"
            />
            
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-24 h-24 rounded-full bg-brand-accent flex items-center justify-center text-white shadow-[0_0_50px_rgba(139,92,246,0.5)] z-10"
              >
                <Play size={32} className="fill-current" />
              </motion.div>
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
            
            <div className="absolute bottom-8 left-8 right-8">
              <p className="text-[10px] font-black tracking-[0.4em] text-brand-accent uppercase mb-2">Highlight Reel</p>
              <h3 className="text-2xl font-display font-black text-white uppercase tracking-tighter">THE MÁFIA @ SUMMER FESTIVAL</h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

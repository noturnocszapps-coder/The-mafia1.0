import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="sobre" className="py-32 px-6 bg-brand-black relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-accent/5 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative z-10 aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop"
              alt="The Máfia DJing"
              className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-10 -left-10 w-32 h-32 border-t-2 border-l-2 border-brand-accent/30 rounded-tl-3xl" />
          <div className="absolute -bottom-10 -right-10 w-32 h-32 border-b-2 border-r-2 border-brand-accent/30 rounded-br-3xl" />
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-accent/5 blur-[100px] -z-10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="h-px w-12 bg-brand-accent" />
            <span className="text-brand-accent font-black tracking-[0.3em] uppercase text-xs">
              The Concept
            </span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-display font-black mb-10 leading-[0.9] tracking-tighter">
            DOMINANDO A <span className="text-brand-accent text-glow-purple">NOITE</span>.
          </h2>
          
          <div className="space-y-8 text-white/60 text-xl font-light leading-relaxed">
            <p>
              O THE MÁFIA transcende a música. É uma experiência sensorial completa, onde cada batida é sincronizada com uma identidade visual agressiva e sofisticada.
            </p>
            <p>
              Nascido para os grandes palcos, o grupo une a precisão técnica de DJs experientes com uma performance de palco que hipnotiza multidões. Não entregamos apenas um set; entregamos o clímax do seu evento.
            </p>
            
            <div className="pt-8 border-t border-white/10">
              <p className="text-2xl font-display font-bold text-white italic leading-tight">
                "Transformamos pistas em arenas. Transformamos eventos em lendas."
              </p>
            </div>
          </div>
          
          <div className="mt-16 grid grid-cols-3 gap-8">
            <div>
              <h4 className="text-4xl font-display font-black text-white mb-2">500+</h4>
              <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold">Shows Realizados</p>
            </div>
            <div>
              <h4 className="text-4xl font-display font-black text-white mb-2">1M+</h4>
              <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold">Pessoas Impactadas</p>
            </div>
            <div>
              <h4 className="text-4xl font-display font-black text-white mb-2">Top</h4>
              <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold">Performance Art</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

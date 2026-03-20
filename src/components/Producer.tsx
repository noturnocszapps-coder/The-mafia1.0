import { motion } from 'motion/react';
import { ShieldCheck, Zap, Globe, BarChart3 } from 'lucide-react';

const features = [
  { icon: <ShieldCheck size={20} />, title: 'Gestão de Booking', desc: 'Atendimento comercial ágil e contratos seguros.' },
  { icon: <Zap size={20} />, title: 'Produção Técnica', desc: 'Rider técnico de alta performance e suporte total.' },
  { icon: <Globe size={20} />, title: 'Marketing Artístico', desc: 'Posicionamento de marca e presença digital forte.' },
  { icon: <BarChart3 size={20} />, title: 'Visão Comercial', desc: 'Foco em resultados e experiência do contratante.' },
];

export default function Producer() {
  return (
    <section id="produtora" className="py-32 px-6 bg-brand-black relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-[0.02] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-brand-accent/10 blur-[100px] rounded-full" />
            
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="relative z-10 aspect-square rounded-3xl bg-brand-graphite border border-white/10 p-12 flex flex-col items-center justify-center text-center shadow-2xl"
            >
              <div className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center mb-8 border border-white/10 group hover:border-brand-accent transition-colors">
                <span className="text-5xl font-display font-black tracking-tighter text-white group-hover:text-brand-accent transition-colors">M</span>
              </div>
              <h3 className="text-3xl font-display font-black mb-2 tracking-tighter">MEGALODON</h3>
              <p className="text-brand-accent font-black tracking-[0.4em] uppercase text-[10px] mb-8">Produções e Eventos</p>
              
              <div className="w-full h-px bg-white/10 mb-8" />
              
              <div className="grid grid-cols-2 gap-4 w-full">
                <div className="text-left">
                  <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-1">Status</p>
                  <p className="text-xs font-bold text-emerald-500 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    OPERACIONAL
                  </p>
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-1">Região</p>
                  <p className="text-xs font-bold text-white">NACIONAL</p>
                </div>
              </div>
            </motion.div>
            
            {/* Decorative Element */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-accent/5 blur-[60px] rounded-full" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="h-px w-12 bg-brand-accent" />
              <span className="text-brand-accent font-black tracking-[0.4em] uppercase text-xs">The Structure</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-display font-black mb-8 leading-none tracking-tighter">
              A FORÇA POR TRÁS DO <span className="text-white/10">ESPETÁCULO</span>.
            </h2>
            
            <p className="text-xl text-white/60 mb-12 leading-relaxed font-medium">
              A Megalodon Produções e Eventos é o braço executivo que garante a excelência comercial e técnica do THE MÁFIA. Nossa missão é entregar segurança, profissionalismo e resultados para cada contratante.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className="text-brand-accent group-hover:scale-110 transition-transform">
                      {feature.icon}
                    </div>
                    <h4 className="font-display font-black text-sm uppercase tracking-widest text-white">
                      {feature.title}
                    </h4>
                  </div>
                  <p className="text-sm text-white/40 leading-relaxed font-medium">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

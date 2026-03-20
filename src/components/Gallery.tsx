import { motion } from 'motion/react';

const images = [
  {
    url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop',
    title: 'Mainstage Energy',
    size: 'large',
  },
  {
    url: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?q=80&w=2070&auto=format&fit=crop',
    title: 'The Crowd',
    size: 'small',
  },
  {
    url: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=2070&auto=format&fit=crop',
    title: 'Lights & Smoke',
    size: 'small',
  },
  {
    url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=2070&auto=format&fit=crop',
    title: 'Club Night',
    size: 'small',
  },
  {
    url: 'https://images.unsplash.com/photo-1514525253361-bee8718a74a2?q=80&w=2012&auto=format&fit=crop',
    title: 'Backstage View',
    size: 'large',
  },
  {
    url: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=2070&auto=format&fit=crop',
    title: 'Festival Vibes',
    size: 'small',
  },
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-32 px-6 bg-brand-black relative">
      <div className="absolute inset-0 bg-noise opacity-[0.02] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-brand-accent" />
              <span className="text-brand-accent font-black tracking-[0.3em] uppercase text-xs">
                Visual Experience
              </span>
            </div>
            <h2 className="text-6xl md:text-8xl font-display font-black leading-[0.85] tracking-tighter">
              A ARTE DO <span className="text-white/20">ESPETÁCULO</span>.
            </h2>
          </div>
          <p className="text-white/40 text-xl font-light max-w-sm leading-relaxed">
            Capturando a essência da multidão e a energia incontrolável de cada performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[300px]">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className={cn(
                "group relative rounded-3xl overflow-hidden border border-white/10 cursor-pointer",
                img.size === 'large' ? 'md:col-span-8' : 'md:col-span-4'
              )}
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-1"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              
              <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-brand-accent text-[10px] font-black tracking-[0.3em] uppercase mb-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                  Live Performance
                </span>
                <h3 className="text-2xl font-display font-black text-white">
                  {img.title}
                </h3>
              </div>
              
              {/* Corner Accent */}
              <div className="absolute top-6 right-6 w-8 h-8 border-t border-r border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { cn } from '@/src/lib/utils';

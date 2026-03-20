import { motion } from 'motion/react';
import { Instagram, ExternalLink, Play } from 'lucide-react';

const feedItems = [
  { url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop', type: 'video' },
  { url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop', type: 'photo' },
  { url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop', type: 'video' },
  { url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=2070&auto=format&fit=crop', type: 'photo' },
];

export default function InstagramSection() {
  return (
    <section className="py-32 px-6 bg-brand-graphite relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-[0.02] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <span className="h-px w-8 bg-brand-accent" />
            <span className="text-brand-accent font-black tracking-[0.4em] uppercase text-xs">
              Social Connection
            </span>
            <span className="h-px w-8 bg-brand-accent" />
          </motion.div>
          
          <h2 className="text-5xl md:text-8xl font-display font-black leading-none tracking-tighter mb-6">
            NOSSA <span className="text-white/10">ESTRADA</span>.
          </h2>
          
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="https://www.instagram.com/mafiadjsoficial"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-2xl font-display font-black text-white/40 hover:text-brand-accent transition-all group"
          >
            <Instagram className="group-hover:rotate-12 transition-transform" />
            @mafiadjsoficial
            <ExternalLink size={16} />
          </motion.a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {feedItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="aspect-square rounded-3xl bg-brand-black border border-white/5 overflow-hidden relative group cursor-pointer"
            >
              <img 
                src={item.url} 
                className="w-full h-full object-cover opacity-40 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700" 
                referrerPolicy="no-referrer"
              />
              
              {item.type === 'video' && (
                <div className="absolute top-4 right-4 text-white/50">
                  <Play size={20} className="fill-current" />
                </div>
              )}
              
              <div className="absolute inset-0 bg-brand-accent/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="text-white scale-150" size={32} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <motion.a
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
            whileTap={{ scale: 0.95 }}
            href="https://www.instagram.com/mafiadjsoficial"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 px-12 py-5 bg-white/5 border border-white/10 rounded-full font-black text-xs tracking-[0.3em] uppercase transition-all"
          >
            Acompanhar em Tempo Real
          </motion.a>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { Download, FileText, Music, Settings } from 'lucide-react';

const items = [
  { 
    icon: <FileText size={32} />, 
    title: 'Mídia Kit 2026', 
    desc: 'Fotos oficiais, biografia, logos e material de divulgação para redes sociais e flyers.',
    file: 'Mídia Kit'
  },
  { 
    icon: <Settings size={32} />, 
    title: 'Rider Técnico', 
    desc: 'Especificações de som, iluminação, palco e estrutura necessária para a performance.',
    file: 'Rider Técnico'
  },
  { 
    icon: <Music size={32} />, 
    title: 'Hospitality Rider', 
    desc: 'Necessidades de camarim, logística e hospitalidade para a equipe THE MÁFIA.',
    file: 'Hospitality'
  },
];

export default function MediaKit() {
  return (
    <section id="midia-kit" className="py-32 px-6 bg-brand-black relative overflow-hidden">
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
            <span className="text-brand-accent font-black tracking-[0.4em] uppercase text-xs">Resources</span>
            <span className="h-px w-8 bg-brand-accent" />
          </motion.div>
          
          <h2 className="text-5xl md:text-8xl font-display font-black leading-none tracking-tighter mb-6">
            ÁREA DO <span className="text-white/10">CONTRATANTE</span>.
          </h2>
          <p className="text-white/40 text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Materiais oficiais para produção e divulgação do seu evento. Tudo o que você precisa para garantir o padrão THE MÁFIA.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-10 rounded-3xl bg-brand-graphite border border-white/5 relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 blur-[60px] rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-accent/10 transition-colors" />
              
              <div className="text-brand-accent mb-8 group-hover:scale-110 transition-transform origin-left">
                {item.icon}
              </div>
              
              <h3 className="text-2xl font-display font-black mb-4 text-white uppercase tracking-tighter">
                {item.title}
              </h3>
              
              <p className="text-white/40 text-sm leading-relaxed mb-10 font-medium">
                {item.desc}
              </p>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center gap-3 font-black text-[10px] tracking-[0.3em] uppercase hover:bg-white hover:text-brand-black transition-all"
              >
                <Download size={14} />
                Download {item.file}
              </motion.button>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-8 rounded-3xl bg-brand-accent/5 border border-brand-accent/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-accent">
              <FileText size={24} />
            </div>
            <div>
              <h4 className="text-xl font-display font-black text-white uppercase tracking-tighter">Dúvidas Técnicas?</h4>
              <p className="text-white/40 text-sm font-medium">Fale diretamente com nosso diretor técnico.</p>
            </div>
          </div>
          <a
            href="https://wa.me/5518999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-brand-accent text-white font-black rounded-full text-[10px] tracking-[0.3em] uppercase hover:bg-white hover:text-brand-accent transition-all"
          >
            Suporte Técnico
          </a>
        </div>
      </div>
    </section>
  );
}

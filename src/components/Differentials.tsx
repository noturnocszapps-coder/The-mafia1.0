import { motion } from 'motion/react';
import { ShieldCheck, Zap, Users, Music, Star, Headphones } from 'lucide-react';

const differentials = [
  {
    icon: <Zap className="text-brand-accent" size={32} />,
    title: 'Energia de Pista',
    description: 'Performance explosiva que mantém o público conectado do início ao fim.',
  },
  {
    icon: <Users className="text-brand-accent" size={32} />,
    title: 'Presença de Palco',
    description: 'Identidade visual e carisma que transformam o palco em um espetáculo.',
  },
  {
    icon: <Music className="text-brand-accent" size={32} />,
    title: 'Repertório Estratégico',
    description: 'Curadoria musical pensada para cada tipo de evento e perfil de público.',
  },
  {
    icon: <ShieldCheck className="text-brand-accent" size={32} />,
    title: 'Produção Profissional',
    description: 'Suporte técnico e artístico de alto nível garantido pela Megalodon.',
  },
  {
    icon: <Star className="text-brand-accent" size={32} />,
    title: 'Identidade Marcante',
    description: 'Um conceito artístico único que agrega valor à marca do seu evento.',
  },
  {
    icon: <Headphones className="text-brand-accent" size={32} />,
    title: 'Experiência em Festivais',
    description: 'Know-how para atuar em grandes palcos e eventos de grande porte.',
  },
];

export default function Differentials() {
  return (
    <section id="diferenciais" className="py-32 px-6 bg-brand-graphite relative overflow-hidden">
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
              Why Hire Us
            </span>
            <span className="h-px w-8 bg-brand-accent" />
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-8xl font-display font-black leading-none tracking-tighter"
          >
            DIFERENCIAIS <span className="text-white/10">ELITE</span>.
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {differentials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              whileHover={{ y: -15, backgroundColor: 'rgba(255, 255, 255, 0.03)' }}
              className="p-10 rounded-[2.5rem] bg-brand-black border border-white/5 hover:border-brand-accent/40 transition-all duration-500 group relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-accent/5 blur-[60px] rounded-full group-hover:bg-brand-accent/10 transition-all" />
              
              <div className="w-16 h-16 rounded-2xl bg-brand-accent/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-brand-accent transition-all duration-500">
                <div className="group-hover:text-white transition-colors">
                  {item.icon}
                </div>
              </div>
              
              <h3 className="text-2xl font-display font-black mb-4 text-white tracking-tight">
                {item.title}
              </h3>
              <p className="text-white/40 leading-relaxed font-light text-lg">
                {item.description}
              </p>
              
              <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] font-black tracking-widest text-brand-accent uppercase">
                  Premium Standard
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

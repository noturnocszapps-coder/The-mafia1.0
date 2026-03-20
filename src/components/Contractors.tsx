import { motion } from 'motion/react';
import { Building2, GraduationCap, PartyPopper, Trophy, Music2, MapPin } from 'lucide-react';

const contractorTypes = [
  { icon: <Building2 />, name: 'Casas Noturnas' },
  { icon: <GraduationCap />, name: 'Festas Universitárias' },
  { icon: <PartyPopper />, name: 'Eventos Corporativos' },
  { icon: <Trophy />, name: 'Aniversários Premium' },
  { icon: <Music2 />, name: 'Festivais' },
  { icon: <MapPin />, name: 'Labels Próprias' },
];

export default function Contractors() {
  return (
    <section className="py-32 px-6 bg-brand-black relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-[0.02] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-brand-accent" />
              <span className="text-brand-accent font-black tracking-[0.3em] uppercase text-xs">
                Booking Open
              </span>
            </div>
            
            <h2 className="text-6xl md:text-8xl font-display font-black mb-10 leading-[0.85] tracking-tighter">
              LEVE A <span className="text-brand-accent text-glow-purple">MÁFIA</span> AO SEU PALCO.
            </h2>
            
            <p className="text-white/50 text-xl font-light leading-relaxed mb-12 max-w-xl">
              Seja uma arena lotada ou um evento exclusivo para convidados selecionados, entregamos a mesma intensidade e profissionalismo.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              {contractorTypes.map((type, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 text-white/60 group cursor-default"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-all duration-300">
                    {type.icon}
                  </div>
                  <span className="font-bold tracking-tight group-hover:text-white transition-colors">{type.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative group">
              <img
                src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop"
                alt="Contracting The Máfia"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
              
              {/* Floating Badge */}
              <motion.div 
                initial={{ rotate: -10, scale: 0.8, opacity: 0 }}
                whileInView={{ rotate: -5, scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
                className="absolute -bottom-6 -right-6 bg-brand-accent p-10 rounded-3xl shadow-2xl border border-white/20"
              >
                <p className="text-white font-display font-black text-4xl leading-none mb-2 tracking-tighter">BOOKING</p>
                <p className="text-white/70 text-[10px] uppercase tracking-[0.3em] font-black">Season 2026/27</p>
              </motion.div>
            </div>
            
            {/* Decorative Light */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-brand-accent/20 blur-[100px] -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

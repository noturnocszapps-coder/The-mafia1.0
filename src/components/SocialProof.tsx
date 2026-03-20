import { motion } from 'motion/react';
import { CheckCircle2, Trophy, Users2, Calendar } from 'lucide-react';

const stats = [
  { icon: <Calendar size={24} />, value: '500+', label: 'Shows Realizados' },
  { icon: <Users2 size={24} />, value: '1M+', label: 'Público Impactado' },
  { icon: <Trophy size={24} />, value: 'Top 10', label: 'Booking Nacional' },
  { icon: <CheckCircle2 size={24} />, value: '100%', label: 'Satisfação' },
];

export default function SocialProof() {
  return (
    <section className="py-24 px-6 bg-brand-black border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6 text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-all duration-500 border border-white/10">
                {stat.icon}
              </div>
              <h4 className="text-4xl md:text-5xl font-display font-black text-white mb-2 tracking-tighter">
                {stat.value}
              </h4>
              <p className="text-xs font-black tracking-[0.2em] text-white/40 uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
        
        {/* Placeholder for Logos */}
        <div className="mt-24 pt-12 border-t border-white/5 overflow-hidden">
          <p className="text-center text-[10px] font-black tracking-[0.4em] text-white/20 uppercase mb-12">
            Já se apresentaram em
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-20 grayscale">
            {['CLUB X', 'FESTIVAL Y', 'ARENA Z', 'LABEL W', 'EVENTO K'].map((logo) => (
              <span key={logo} className="text-2xl font-display font-black tracking-tighter italic">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Instagram, MessageCircle, CheckCircle } from 'lucide-react';
import { useState } from 'react';

type FormData = {
  nome: string;
  empresa: string;
  cidade: string;
  whatsapp: string;
  email: string;
  data: string;
  tipoEvento: string;
  orcamento: string;
  mensagem: string;
};

export default function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit = (data: FormData) => {
    console.log('Form Data:', data);
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contato" className="py-24 px-6 bg-brand-graphite relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-[0.02] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-brand-accent" />
              <span className="text-brand-accent font-black tracking-[0.4em] uppercase text-xs">Direct Booking</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-display font-black mb-8 leading-none tracking-tighter">
              SOLICITE UM <span className="text-white/10">ORÇAMENTO</span>.
            </h2>
            
            <p className="text-xl text-white/60 mb-12 leading-relaxed font-medium">
              Preencha o formulário abaixo com os detalhes do seu evento. Nossa equipe comercial responderá em até 24 horas com uma proposta personalizada e rider técnico.
            </p>

            <div className="space-y-6">
              <motion.a
                whileHover={{ x: 10 }}
                href="https://wa.me/5518999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-6 p-8 rounded-3xl bg-brand-black border border-white/5 hover:border-green-500/50 transition-all group"
              >
                <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500 group-hover:bg-green-500 group-hover:text-white transition-all">
                  <MessageCircle size={32} />
                </div>
                <div>
                  <p className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-black mb-1">WhatsApp Direto</p>
                  <p className="text-2xl font-display font-black text-white uppercase tracking-tighter">Falar com Booking</p>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ x: 10 }}
                href="https://www.instagram.com/megalodon.prod"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-6 p-8 rounded-3xl bg-brand-black border border-white/5 hover:border-brand-accent/50 transition-all group"
              >
                <div className="w-16 h-16 rounded-2xl bg-brand-accent/10 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-all">
                  <Instagram size={32} />
                </div>
                <div>
                  <p className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-black mb-1">Instagram Produtora</p>
                  <p className="text-2xl font-display font-black text-white uppercase tracking-tighter">@megalodon.prod</p>
                </div>
              </motion.a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-brand-black p-8 md:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl relative"
          >
            <AnimatePresence>
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute inset-0 z-20 bg-brand-black rounded-[2.5rem] flex flex-col items-center justify-center text-center p-12"
                >
                  <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 mb-8">
                    <CheckCircle size={48} />
                  </div>
                  <h3 className="text-3xl font-display font-black text-white uppercase tracking-tighter mb-4">Solicitação Enviada!</h3>
                  <p className="text-white/40 font-medium leading-relaxed">
                    Recebemos seus dados. Nossa equipe comercial entrará em contato em breve para alinhar os detalhes.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 text-xs font-black tracking-widest text-brand-accent uppercase hover:text-white transition-colors"
                  >
                    Enviar outra mensagem
                  </button>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Nome Completo</label>
                  <input
                    {...register('nome', { required: true })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-accent transition-all placeholder:text-white/10"
                    placeholder="Seu nome"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Empresa / Contratante</label>
                  <input
                    {...register('empresa')}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-accent transition-all placeholder:text-white/10"
                    placeholder="Nome da empresa/casa"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">WhatsApp</label>
                  <input
                    {...register('whatsapp', { required: true })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-accent transition-all placeholder:text-white/10"
                    placeholder="(00) 00000-0000"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">E-mail Corporativo</label>
                  <input
                    {...register('email', { required: true })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-accent transition-all placeholder:text-white/10"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Data do Evento</label>
                  <input
                    {...register('data', { required: true })}
                    type="date"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-accent transition-all [color-scheme:dark]"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Tipo de Evento</label>
                  <select
                    {...register('tipoEvento', { required: true })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-accent transition-all appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-brand-black">Selecione</option>
                    <option value="club" className="bg-brand-black">Club / Boate</option>
                    <option value="festival" className="bg-brand-black">Festival</option>
                    <option value="corporate" className="bg-brand-black">Corporativo</option>
                    <option value="private" className="bg-brand-black">Privado / Aniversário</option>
                    <option value="university" className="bg-brand-black">Universitário</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Mensagem / Observações</label>
                <textarea
                  {...register('mensagem')}
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-brand-accent transition-all placeholder:text-white/10 resize-none"
                  placeholder="Conte-nos mais sobre o evento, local e orçamento previsto..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-6 bg-brand-accent text-white font-black rounded-2xl text-xs tracking-[0.4em] uppercase hover:bg-white hover:text-brand-accent transition-all flex items-center justify-center gap-4 shadow-2xl shadow-brand-accent/20"
              >
                Solicitar Orçamento <Send size={18} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

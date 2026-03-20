import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'Como faço para contratar o THE MÁFIA?',
    answer: 'Você pode entrar em contato diretamente pelo nosso formulário de orçamento no site ou através do nosso WhatsApp oficial de booking. Nossa equipe comercial irá avaliar a data e o tipo de evento para enviar uma proposta.',
  },
  {
    question: 'O grupo atende em outras cidades e estados?',
    answer: 'Sim, o THE MÁFIA atende em todo o território nacional e também datas internacionais. Os custos de logística (transporte e hospedagem) são negociados conforme a localidade.',
  },
  {
    question: 'Vocês realizam eventos privados como casamentos e aniversários?',
    answer: 'Sim, realizamos eventos privados premium. Adaptamos nossa performance para garantir que a energia seja adequada ao perfil dos seus convidados, mantendo sempre a identidade do grupo.',
  },
  {
    question: 'Qual a estrutura técnica necessária para o show?',
    answer: 'Enviamos um rider técnico detalhado após a contratação. Basicamente, precisamos de equipamentos de som profissionais (P.A.), CDJs de última geração e uma estrutura de iluminação/LED que suporte nossa identidade visual.',
  },
  {
    question: 'Quanto custa o show do THE MÁFIA?',
    answer: 'O valor do cachê varia dependendo da data, localidade, tipo de evento e duração da performance. Solicite um orçamento para receber os valores atualizados.',
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 bg-brand-black">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-brand-accent font-bold tracking-widest uppercase text-sm mb-4 block">
            Dúvidas Frequentes
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black">
            PERGUNTAS <span className="text-white/30">COMUNS</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-white/10 rounded-2xl overflow-hidden bg-brand-graphite/50"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
              >
                <span className="font-bold text-lg text-white/90">{faq.question}</span>
                {activeIndex === index ? <Minus size={20} className="text-brand-accent" /> : <Plus size={20} className="text-white/30" />}
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-white/60 leading-relaxed border-t border-white/5">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

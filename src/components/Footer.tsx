import { Instagram, MessageCircle, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-black pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <h2 className="text-3xl font-display font-black mb-6 tracking-tighter">
              THE <span className="text-brand-accent">MÁFIA</span>
            </h2>
            <p className="text-white/50 max-w-sm leading-relaxed mb-8">
              Transformando eventos em experiências cinematográficas através da música, energia e identidade visual.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/mafiadjsoficial" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-accent transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-accent transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Navegação</h4>
            <ul className="space-y-4">
              <li><a href="#sobre" className="text-white/50 hover:text-white transition-colors">O Grupo</a></li>
              <li><a href="#produtora" className="text-white/50 hover:text-white transition-colors">Produtora</a></li>
              <li><a href="#diferenciais" className="text-white/50 hover:text-white transition-colors">Diferenciais</a></li>
              <li><a href="#galeria" className="text-white/50 hover:text-white transition-colors">Galeria</a></li>
              <li><a href="#contato" className="text-white/50 hover:text-white transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Produtora</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/50">
                <MapPin size={18} className="text-brand-accent shrink-0" />
                <span>Megalodon Produções e Eventos</span>
              </li>
              <li className="flex items-center gap-3 text-white/50">
                <Mail size={18} className="text-brand-accent shrink-0" />
                <span>contato@megalodon.prod</span>
              </li>
              <li className="flex items-center gap-3 text-white/50">
                <Instagram size={18} className="text-brand-accent shrink-0" />
                <span>@megalodon.prod</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] text-white/30 uppercase tracking-widest font-bold">
          <p>© 2026 THE MÁFIA & MEGALODON PRODUÇÕES. TODOS OS DIREITOS RESERVADOS.</p>
          <div className="flex items-center gap-4">
            <span>DESIGNED FOR IMPACT</span>
            <span className="h-3 w-px bg-white/10" />
            <a 
              href="https://www.ntaplicacoes.com.br" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Desenvolvido por NT Aplicações
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

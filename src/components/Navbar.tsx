import { motion } from 'motion/react';
import { Instagram, Menu, X, Download } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O Grupo', href: '#sobre' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Produtora', href: '#produtora' },
    { name: 'Galeria', href: '#galeria' },
    { name: 'Mídia Kit', href: '#midia-kit' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-6',
        isScrolled ? 'bg-brand-black/60 backdrop-blur-2xl border-b border-white/5 py-4' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <span className="text-3xl font-display font-black tracking-tighter text-white">
            THE <span className="text-brand-accent text-glow-purple">MÁFIA</span>
          </span>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[10px] font-black text-white/50 hover:text-brand-accent transition-all uppercase tracking-[0.3em]"
            >
              {link.name}
            </a>
          ))}
          
          <div className="h-4 w-px bg-white/10" />
          
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/mafiadjsoficial"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-white/5 rounded-full hover:bg-brand-accent hover:text-white transition-all border border-white/10"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#contato"
              className="px-8 py-3 bg-brand-accent text-white rounded-full text-[10px] font-black tracking-[0.2em] hover:bg-brand-accent/80 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-brand-accent/20"
            >
              CONTRATAR SHOW
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2 bg-white/5 rounded-lg border border-white/10"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-brand-black/95 backdrop-blur-3xl border-b border-white/10 p-8 flex flex-col gap-6 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-2xl font-display font-black text-white/70 hover:text-brand-accent transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex flex-col gap-4 pt-6 border-t border-white/10">
            <a
              href="#contato"
              className="w-full text-center px-6 py-4 bg-brand-accent text-white rounded-full text-xs font-black tracking-widest"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              CONTRATAR SHOW
            </a>
            <a
              href="#"
              className="w-full text-center px-6 py-4 bg-white/5 border border-white/10 text-white rounded-full text-xs font-black tracking-widest flex items-center justify-center gap-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Download size={16} /> MÍDIA KIT
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

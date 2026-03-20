import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Producer from './components/Producer';
import Differentials from './components/Differentials';
import Gallery from './components/Gallery';
import VideoHighlight from './components/VideoHighlight';
import InstagramSection from './components/InstagramSection';
import MediaKit from './components/MediaKit';
import Contractors from './components/Contractors';
import SocialProof from './components/SocialProof';
import ContactForm from './components/ContactForm';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        
        <About />
        
        <Differentials />
        
        <Producer />
        
        <Gallery />
        
        <VideoHighlight />

        <InstagramSection />
        
        <MediaKit />

        <SocialProof />

        <Contractors />
        
        <section className="py-24 px-6 bg-brand-accent text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
          <div className="max-w-4xl mx-auto relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-7xl font-display font-black mb-8 leading-none"
            >
              SEU EVENTO PRECISA DE <span className="text-brand-black">ENERGIA</span>.
            </motion.h2>
            <p className="text-xl md:text-2xl mb-12 text-white/80 font-medium">
              Fale com a produção e leve o THE MÁFIA para o seu palco agora.
            </p>
            <a
              href="#contato"
              className="inline-block px-12 py-5 bg-white text-brand-accent font-black rounded-full text-sm tracking-widest uppercase hover:bg-brand-black hover:text-white transition-all shadow-2xl"
            >
              Solicitar Proposta
            </a>
          </div>
        </section>

        <ContactForm />
        
        <FAQ />
      </main>

      <Footer />
      
      <WhatsAppButton />
    </div>
  );
}

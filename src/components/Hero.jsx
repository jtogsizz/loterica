import { motion } from 'framer-motion';
import { Phone, ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center text-center lg:text-left"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
              <span className="block text-primary">Sorte e Segurança</span>
              <span className="block text-accent mt-2">no seu dia a dia</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 font-medium">
              A <span className="text-primary font-bold">Lotérica Leãozinho</span> é o seu ponto de confiança para jogos, bolões e serviços bancários. Atendimento presencial rápido e cordial.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => scrollToSection('jogos')}
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-primary/30 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Ver jogos disponíveis</span>
                <ArrowRight size={20} />
              </button>
              
              <a
                href={`https://wa.me/${siteData.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200 hover:border-slate-300 px-8 py-4 rounded-full font-bold shadow-md transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <Phone size={20} className="text-accent" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-slate-200/60 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <span className="block text-2xl font-bold text-primary">100%</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Seguro</span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block text-2xl font-bold text-accent">Rápido</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Atendimento</span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block text-2xl font-bold text-primary">Oficial</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Caixa</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Image / Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative group">
              <img
                src={siteData.images.hero}
                alt="Lotérica Leãozinho"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent pointer-events-none" />
            </div>
            
            {/* Floating Element */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 max-w-xs border border-slate-50"
            >
              <div className="bg-accent/10 p-3 rounded-xl text-accent">
                <ArrowRight size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Visite nossa unidade</p>
                <p className="text-xs text-slate-500">Realize seus sonhos hoje</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

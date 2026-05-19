import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function ContactSection() {
  return (
    <section id="contato" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Fale Conosco
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto font-medium">
            Dúvidas sobre jogos, bolões ou serviços? Entre em contato com nossa equipe.
          </p>
          <div className="mt-4 flex justify-center">
            <div className="h-1 w-20 bg-accent rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          {/* WhatsApp Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 flex flex-col items-center text-center group hover:bg-white/10 transition-colors duration-300"
          >
            <div className="p-4 rounded-2xl bg-accent/20 text-accent mb-6">
              <MessageCircle size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
            <p className="text-slate-300 text-sm mb-6">Atendimento rápido e prático para suas dúvidas.</p>
            <a
              href={`https://wa.me/${siteData.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent font-bold hover:text-orange-400 transition-colors duration-300 flex items-center gap-2"
            >
              <span>{siteData.contact.whatsappDisplay}</span>
            </a>
          </motion.div>

          {/* Phone Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 flex flex-col items-center text-center group hover:bg-white/10 transition-colors duration-300"
          >
            <div className="p-4 rounded-2xl bg-primary/20 text-primary-dark mb-6">
              <Phone size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Telefone Fixo</h3>
            <p className="text-slate-300 text-sm mb-6">Ligue diretamente para nossa unidade.</p>
            <a
              href={`tel:${siteData.contact.phone.replace(/\D/g, '')}`}
              className="text-white font-bold hover:text-slate-300 transition-colors duration-300"
            >
              {siteData.contact.phone}
            </a>
          </motion.div>

          {/* Hours Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 flex flex-col items-center text-center group hover:bg-white/10 transition-colors duration-300"
          >
            <div className="p-4 rounded-2xl bg-white/10 text-slate-300 mb-6">
              <Clock size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Horários</h3>
            <p className="text-slate-300 text-sm mb-6">Acompanhe nossa disponibilidade.</p>
            <div className="text-slate-200 text-sm font-semibold space-y-1">
              {siteData.contact.hours.slice(0, 2).map((item, index) => (
                <p key={index}>{item.days}: <span className="font-bold">{item.time}</span></p>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Action Button */}
        <div className="flex justify-center">
          <a
            href={`https://wa.me/${siteData.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-accent hover:bg-orange-600 text-white px-10 py-5 rounded-full font-bold shadow-lg hover:shadow-orange-500/30 transition-all duration-300 transform hover:-translate-y-0.5 text-lg"
          >
            <MessageCircle size={24} />
            <span>Iniciar Conversa no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}

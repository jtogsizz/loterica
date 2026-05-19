import { motion } from 'framer-motion';
import { MapPin, ExternalLink, Clock } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function LocationSection() {
  return (
    <section id="localizacao" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Onde Estamos
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Localização privilegiada e de fácil acesso para você realizar suas apostas.
          </p>
          <div className="mt-4 flex justify-center">
            <div className="h-1 w-20 bg-accent rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-100 shadow-xl"
          >
            <div className="flex items-start gap-4 mb-8">
              <div className="bg-primary/10 p-3 rounded-2xl text-primary mt-1">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Endereço</h3>
                <p className="text-slate-600 leading-relaxed font-medium">
                  {siteData.contact.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 mb-8">
              <div className="bg-accent/10 p-3 rounded-2xl text-accent mt-1">
                <Clock size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Horário de Funcionamento</h3>
                <div className="space-y-2">
                  {siteData.contact.hours.map((item, index) => (
                    <div key={index} className="flex justify-between gap-4 border-b border-slate-200/60 pb-2 last:border-0 last:pb-0">
                      <span className="text-slate-600 text-sm font-semibold">{item.days}</span>
                      <span className="text-slate-800 text-sm font-bold">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href={siteData.contact.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3.5 rounded-full font-bold shadow-lg hover:shadow-primary/30 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <MapPin size={18} />
                <span>Ver no Google Maps</span>
              </a>

              <a
                href={`https://www.google.com/maps/place/Loterica+Le%C3%A3ozinho/@-23.7225635,-46.6887963,20z/data=!4m8!3m7!1s0x94ce4f74c328e571:0x7d1c00adaba4e447!8m2!3d-23.722493!4d-46.6889837!9m1!1b1!16s%2Fg%2F1pty049k0?entry=ttu&g_ep=EgoyMDI2MDUxMy4wIKXMDSoASAFQAw%3D%3D`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 px-6 py-3.5 rounded-full font-bold shadow-sm transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span>Nos-avalie</span>
                <ExternalLink size={18} className="text-slate-400" />
              </a>
            </div>

          </motion.div>

          {/* Map / Visual Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px] group"
          >
            {/* Imagem representativa de mapa */}
            <img
              src={siteData.images.location}
              alt="Mapa de Localização"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent pointer-events-none" />

            {/* Floating Marker Card */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-100 animate-bounce">
                <div className="bg-accent p-2 rounded-xl text-white">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Lotérica Leãozinho</p>
                  <p className="text-xs text-slate-500">Estamos aqui!</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

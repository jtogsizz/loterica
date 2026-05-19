import { motion } from 'framer-motion';
import { siteData } from '../data/siteData';

export default function AboutSection() {
  return (
    <section id="sobre" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center order-2 lg:order-1"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Sobre a Lotérica Leãozinho
            </h2>

            <p className="text-lg text-slate-600 mb-6 leading-relaxed font-medium">
              Nascemos com o propósito de ser mais que um local para apostas. Somos parte do bairro, um ponto de encontro e de realização de sonhos para nossa comunidade.
            </p>

            <p className="text-base text-slate-500 mb-6 leading-relaxed">
              Com anos de tradição, nossa equipe é treinada para oferecer um atendimento rápido, seguro e extremamente cordial. Sabemos que o seu tempo é precioso, por isso otimizamos nossos processos para que você resolva suas pendências bancárias ou faça sua fezinha sem complicações.
            </p>

            <p className="text-base text-slate-500 mb-8 leading-relaxed">
              Venha nos fazer uma visita, tomar um café e conferir as oportunidades da semana. Aqui, a sua sorte é tratada com o respeito que ela merece.
            </p>

            {/* Values / Highlights */}
            <div className="grid grid-cols-2 gap-6">
              <div className="border-l-4 border-accent pl-4">
                <h4 className="text-lg font-bold text-slate-900 mb-1">Confiança</h4>
                <p className="text-sm text-slate-500">Operações 100% seguras e oficiais Caixa.</p>
              </div>
              <div className="border-l-4 border-primary pl-4">
                <h4 className="text-lg font-bold text-slate-900 mb-1">Proximidade</h4>
                <p className="text-sm text-slate-500">O carinho de um comércio local.</p>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-xl relative group">
              <img
                src={siteData.images.about}
                alt="Equipe Lotérica Leãozinho"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent pointer-events-none" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

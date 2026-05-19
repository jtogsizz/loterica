import { motion } from 'framer-motion';
import { Phone, Award, Ticket } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function FeaturedGames() {
  return (
    <section className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Background Decorative Circles */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-2 bg-accent/20 text-accent px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 border border-accent/20">
            <Award size={16} />
            <span>Oportunidade Exclusiva</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 tracking-tight text-white max-w-4xl">
            Destaques da Semana e Bolões Oficiais
          </h2>
          
          <p className="text-lg md:text-xl text-slate-100 mb-12 leading-relaxed font-medium max-w-3xl">
            Na Lotérica Leãozinho, preparamos bolões especiais para os principais concursos da Caixa. Jogar em grupo é a melhor estratégia para concorrer a prêmios milionários dividindo os custos da aposta.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 w-full text-left">
            <div className="flex items-start gap-4 bg-white/5 p-6 md:p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors duration-300">
              <div className="bg-accent/20 p-3.5 rounded-2xl text-accent shrink-0 mt-1">
                <Award size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Cotas acessíveis</h4>
                <p className="text-slate-200 text-sm md:text-base leading-relaxed">Opções que cabem no seu bolso para os maiores sorteios da semana, permitindo que você participe de prêmios gigantes.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 bg-white/5 p-6 md:p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors duration-300">
              <div className="bg-accent/20 p-3.5 rounded-2xl text-accent shrink-0 mt-1">
                <Award size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Jogos estratégicos</h4>
                <p className="text-slate-200 text-sm md:text-base leading-relaxed">Combinações matemáticas inteligentes criadas para ampliar substancialmente sua probabilidade de acerto.</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center gap-7 mt-10">
  <a     
    href={`https://wa.me/${siteData.contact.whatsapp}`}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center gap-3 bg-accent hover:bg-orange-600 text-white px-8 py-4 md:px-10 md:py-5 rounded-full font-bold shadow-xl hover:shadow-orange-500/40 transition-all duration-300 transform hover:-translate-y-1 text-base md:text-lg"
  >
    <Phone size={24} />
    <span>Entrar em contato</span>
  </a>

  <a
    href="https://www.loteriasonline.caixa.gov.br/silce-web/#/bolao-caixa/13600"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white hover:text-primary text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-semibold text-sm md:text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
  >
    <Ticket size={24} className="transition-transform group-hover:rotate-12" />
    <span>Consultar Bolões Disponíveis</span>
  </a>
</div>

        </motion.div>
      </div>
    </section>
  );
}

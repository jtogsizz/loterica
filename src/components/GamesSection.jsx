import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { siteData } from '../data/siteData';

export default function GamesSection() {
  // Função para renderizar o ícone dinamicamente
  const renderIcon = (iconName, className) => {
    const IconComponent = Icons[iconName];
    if (!IconComponent) return <Icons.HelpCircle className={className} />;
    return <IconComponent className={className} />;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="jogos" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Loterias Disponíveis
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Confira as principais modalidades e participe presencialmente. A sorte pode estar ao seu lado.
          </p>
          <div className="mt-4 flex justify-center">
            <div className="h-1 w-20 bg-accent rounded-full" />
          </div>
        </div>

        {/* Games Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6"
        >
          {siteData.games.map((game) => (
            <motion.div
              key={game.id}
              variants={itemVariants}
              className="bg-slate-50 rounded-2xl p-4 md:p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Decorative Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

              <div>
                <div className="flex flex-col 2xl:flex-row 2xl:items-center justify-between mb-3 md:mb-5 gap-2">
                  <div className={`p-2.5 md:p-4 rounded-xl bg-white shadow-sm w-fit ${game.textColor} group-hover:scale-110 transition-transform duration-300`}>
                    {renderIcon(game.icon, "w-6 h-6 md:w-8 md:h-8")}
                  </div>
                  <span className={`text-[10px] md:text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-white shadow-sm border border-slate-100 w-fit ${game.textColor}`}>
                    Oficial
                  </span>
                </div>

                <h3 className="text-base md:text-xl font-bold text-slate-900 mb-1.5 md:mb-3 line-clamp-1">
                  {game.name}
                </h3>

                <p className="text-slate-600 text-xs md:text-sm mb-4 md:mb-6 leading-relaxed line-clamp-3 md:line-clamp-none">
                  {game.description}
                </p>
              </div>

              <div className="pt-3 md:pt-5 border-t border-slate-200/60 mt-auto">
                <p className="text-[10px] md:text-xs font-semibold text-slate-500 mb-1 md:mb-2">
                  Próximo sorteio:
                </p>
                <p className="text-xs md:text-sm font-bold text-slate-800 line-clamp-1 md:line-clamp-none">
                  {game.drawInfo}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Legal Disclaimer */}
        <div className="text-center mt-12">
          <p className="text-xs text-slate-400 max-w-xl mx-auto leading-relaxed">
            * Valores e datas dos sorteios são de responsabilidade da Caixa Econômica Federal. Consulte as informações oficiais atualizadas diretamente em nosso balcão.
          </p>
        </div>
      </div>
    </section>
  );
}

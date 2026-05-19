import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { siteData } from '../data/siteData';

export default function ServicesSection() {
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
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="servicos" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Nossos Serviços
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Muito mais que uma lotérica, um ponto de serviços essenciais para o seu dia a dia.
          </p>
          <div className="mt-4 flex justify-center">
            <div className="h-1 w-20 bg-accent rounded-full" />
          </div>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6"
        >
          {siteData.services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-100 hover:shadow-lg hover:border-slate-200 transition-all duration-300 flex flex-col items-center text-center group"
            >
              <div className="p-3 md:p-4 rounded-xl bg-primary/5 text-primary mb-3 md:mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                {renderIcon(service.icon, "w-6 h-6 md:w-8 md:h-8")}
              </div>
              
              <h3 className="text-sm md:text-lg font-bold text-slate-900 mb-1.5 md:mb-2 line-clamp-2 md:line-clamp-none">
                {service.name}
              </h3>
              
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed line-clamp-3 md:line-clamp-none">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Info Note */}
        <div className="text-center mt-12">
          <p className="text-xs text-slate-400 max-w-xl mx-auto leading-relaxed">
            * Alguns serviços bancários e pagamentos de contas podem variar conforme regras da Caixa Econômica Federal e disponibilidade operacional no momento.
          </p>
        </div>

      </div>
    </section>
  );
}

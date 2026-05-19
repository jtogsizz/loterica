import { ShieldCheck, ExternalLink, Download } from 'lucide-react';
import { useState } from 'react';

const OfficialPoolSection = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="boloes" className="scroll-mt-32 py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#005CA9] rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#F37021] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Card Premium */}
          <div className="bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row relative">
            
            {/* Faixa superior (mobile) / lateral (desktop) para o selo */}
            <div className="bg-[#005CA9] text-white p-4 md:w-16 md:flex-col flex justify-center items-center gap-3">
              <ShieldCheck size={28} className="text-white" />
              <span className="text-sm font-bold uppercase tracking-widest md:rotate-180 md:[writing-mode:vertical-rl]">Ambiente oficial Caixa</span>
            </div>

            {/* Conteúdo principal */}
            <div className="p-8 md:p-12 flex-1 flex flex-col justify-center relative">
              {/* Marca d'água sutil */}
              <div className="absolute top-1/2 right-0 -translate-y-1/2 opacity-[0.03] pointer-events-none">
                <ShieldCheck size={300} />
              </div>

              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center relative z-10">
                
                {/* Imagem / Ícone */}
                <div className="flex-shrink-0 w-24 h-24 sm:w-32 sm:h-32 bg-slate-50 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center p-2">
                  {!imageError ? (
                    <img 
                      src="/apps/loterias-caixa.png" 
                      alt="Aplicativo Loterias Caixa" 
                      className="w-full h-full object-contain"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-[#005CA9]">
                      <div className="text-3xl font-black italic tracking-tighter flex items-center mb-1">
                        CAIXA
                      </div>
                      <span className="text-xs font-bold uppercase text-[#F37021]">Loterias</span>
                    </div>
                  )}
                </div>

                {/* Textos */}
                <div className="flex-1">
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-3 tracking-tight">
                    Bolões da Lotérica Leãozinho
                  </h2>
                  <p className="text-lg font-bold text-[#F37021] mb-4">
                    Confira os bolões disponíveis da nossa unidade diretamente pelo canal oficial da Caixa.
                  </p>
                  <p className="text-slate-600 mb-8 leading-relaxed text-lg">
                    Você será redirecionado para o ambiente oficial das Loterias Caixa, onde poderá consultar os bolões vinculados à Lotérica Leãozinho com total segurança.
                  </p>

                  {/* Botões */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a 
                      href="https://www.loteriasonline.caixa.gov.br/silce-web/#/bolao-caixa/13600"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#F37021] hover:bg-[#d9621b] text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-orange-500/30 hover:-translate-y-1"
                    >
                      <span>Ver Bolões Oficiais</span>
                      <ExternalLink size={20} />
                    </a>
                    
                    <a 
                      href="#" 
                      onClick={(e) => e.preventDefault()}
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-[#005CA9] text-[#005CA9] hover:bg-slate-50 font-bold rounded-xl transition-all shadow-sm hover:-translate-y-1"
                      title="Em breve"
                    >
                      <Download size={20} />
                      <span>Baixar App Loterias Caixa</span>
                    </a>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default OfficialPoolSection;

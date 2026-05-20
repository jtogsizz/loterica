import { ShieldCheck, ExternalLink, Download } from 'lucide-react';
import { useState } from 'react';

const OfficialPoolSection = () => {
  const [imageError, setImageError] = useState(false);
  const [showAppOptions, setShowAppOptions] = useState(false);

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
          <div className="bg-white border border-slate-200 rounded-3xl shadow-xl overflow-visible flex flex-col md:flex-row relative">
            
            {/* Faixa superior (mobile) / lateral (desktop) para o selo */}
            <div className="bg-[#005CA9] text-white p-4 md:w-16 md:flex-col flex justify-center items-center gap-3 rounded-t-3xl md:rounded-tr-none md:rounded-l-3xl">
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

                  {/* Botões Principais e Baixar App */}
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <a 
                        href="https://www.loteriasonline.caixa.gov.br/silce-web/#/bolao-caixa/13600"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#F37021] hover:bg-[#d9621b] text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-orange-500/30 hover:-translate-y-1 w-full sm:w-max"
                      >
                        <span>Ver Bolões Oficiais</span>
                        <ExternalLink size={20} />
                      </a>

                      <button
                        onClick={() => setShowAppOptions(!showAppOptions)}
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-[#005CA9] text-[#005CA9] hover:bg-slate-50 font-bold rounded-xl transition-all shadow-sm hover:-translate-y-1 w-full sm:w-max"
                      >
                        <Download size={20} />
                        <span>Baixar App Loterias Caixa</span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className={`w-4 h-4 transition-transform duration-200 ${showAppOptions ? 'rotate-180' : ''}`}
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </button>
                    </div>

                    {/* Card de plataformas — renderizado no fluxo normal, sem sobreposição */}
                    {showAppOptions && (
                      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 max-w-md">
                        <h3 className="text-[13px] font-semibold text-slate-500 mb-3 uppercase tracking-wider">
                          Escolha sua plataforma
                        </h3>
                        <div className="flex flex-col sm:flex-row gap-3">
                          <a
                            href="https://apps.apple.com/br/app/loterias-caixa/id1436530324"
                            className="flex-1 px-4 py-3 flex items-center gap-3 hover:bg-slate-50 border border-slate-100 rounded-xl transition-colors text-slate-700 font-semibold group shadow-sm"
                          >
                            <div className="w-9 h-9 rounded-full bg-slate-100 group-hover:bg-[#005CA9] group-hover:text-white transition-colors flex items-center justify-center flex-shrink-0 text-[#005CA9]">
                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M16.36 14.08c-.03-2.6 2.1-3.84 2.2-3.9-1.2-1.78-3.07-2.02-3.76-2.05-1.6-.16-3.13.94-3.95.94-.82 0-2.07-.92-3.4-.9-1.73.02-3.32.98-4.2 2.53-1.8 3.12-.46 7.75 1.3 10.28.86 1.25 1.88 2.65 3.24 2.6 1.3-.05 1.8-.84 3.37-.84 1.56 0 2.02.84 3.37.8 1.4-.04 2.27-1.3 3.1-2.55.97-1.4 1.37-2.77 1.4-2.83-.04-.02-2.6-1-2.63-3.08zM14.54 6.8c.7-0.85 1.18-2.04 1.05-3.23-1.02.04-2.27.68-2.98 1.52-.64.76-1.2 1.98-1.05 3.14 1.13.08 2.27-.58 2.98-1.43z"/></svg>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[10px] text-slate-500 font-medium leading-tight uppercase tracking-wider">Baixar na</span>
                              <span className="text-sm font-bold leading-tight">App Store</span>
                            </div>
                          </a>
                          <a
                            href="https://play.google.com/store/apps/details?id=br.gov.caixa.loterias.apostas&pli=1"
                            className="flex-1 px-4 py-3 flex items-center gap-3 hover:bg-slate-50 border border-slate-100 rounded-xl transition-colors text-slate-700 font-semibold group shadow-sm"
                          >
                            <div className="w-9 h-9 rounded-full bg-slate-100 group-hover:bg-[#005CA9] group-hover:text-white transition-colors flex items-center justify-center flex-shrink-0 text-[#005CA9]">
                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M4 3.79c0-1.4 1.5-2.29 2.7-1.6l13.3 7.66c1.19.68 1.19 2.42 0 3.1l-13.3 7.66C5.5 21.29 4 20.4 4 19V3.79z"/></svg>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[10px] text-slate-500 font-medium leading-tight uppercase tracking-wider">Baixar no</span>
                              <span className="text-sm font-bold leading-tight">Google Play</span>
                            </div>
                          </a>
                        </div>
                      </div>
                    )}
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

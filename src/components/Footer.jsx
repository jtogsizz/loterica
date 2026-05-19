import { siteData } from '../data/siteData';

export default function Footer() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-white pt-16 pb-8 border-t border-primary-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand */}
          <div className="md:col-span-2">
            <span className="text-2xl font-bold tracking-wider mb-4 block">
              <span className="text-white">Lotérica</span>
              <span className="text-accent ml-1">Leãozinho</span>
            </span>
            <p className="text-slate-200 text-sm max-w-sm mb-6 leading-relaxed">
              {siteData.tagline}
            </p>
            <p className="text-slate-300 text-xs leading-relaxed max-w-sm">
              A participação nos jogos e a contratação de serviços devem ser realizadas presencialmente em nossa unidade, seguindo as diretrizes e regras oficiais da Caixa Econômica Federal.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-accent mb-4">
              Links Rápidos
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Início', id: 'inicio' },
                { label: 'Jogos', id: 'jogos' },
                { label: 'Serviços', id: 'servicos' },
                { label: 'Sobre Nós', id: 'sobre' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-slate-200 hover:text-accent text-sm transition-colors duration-300 cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-accent mb-4">
              Contato
            </h4>
            <ul className="space-y-2 text-sm text-slate-200">
              <li>{siteData.contact.phone}</li>
              <li>{siteData.contact.whatsappDisplay}</li>
              <li className="text-slate-300 text-xs mt-2">{siteData.contact.address}</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-300 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Lotérica Leãozinho. Todos os direitos reservados.
          </p>
          <div className="text-xs text-slate-400 text-center sm:text-right">
            <p>Site Informativo. Proibida venda de jogos online.</p>
            <p className="mt-1">Não realizamos apostas via internet.</p>
          </div>
        </div>

      </div>
    </footer>
  );
}

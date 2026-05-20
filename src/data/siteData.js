// Atualizar informações quando necessário
import logo from '../assets/images/loterica.png';

export const siteData = {
  name: "Lotérica Leãozinho",
  tagline: "Sua sorte e segurança no coração do bairro.",
  description: "A Lotérica Leãozinho oferece um atendimento próximo, rápido e seguro. Aqui você realiza seus jogos, apostas, bolões e serviços bancários com a confiança de quem conhece a comunidade.",

  contact: {
    whatsapp: "5511912766173", // Substituir pelo número real (formato: DDI + DDD + Número)
    whatsappDisplay: "(11) 91276-6173",
    phone: "(11) 5662-4023",
    address: "R. Elói Pontes, 110 - Jardim Colonial, São Paulo - SP",
    mapsLink: "https://maps.app.goo.gl/AboTS3WBxT4Y4JPg8",
    hours: [
      { days: "Segunda a Sexta", time: "09:00 às 17:40" },
      { days: "Sábado", time: "09:00 às 14:30" },
      { days: "Domingo", time: "Fechado" }
    ]
  },

  // Cores inspiradas na Caixa (para referência no código se necessário)
  colors: {
    primary: "#005CA9", // Azul Caixa
    accent: "#F37021",  // Laranja
    light: "#F8FAFC",
    white: "#FFFFFF"
  },

  games: [
    {
      id: "mega-sena",
      name: "Mega-Sena",
      description: "A loteria que paga milhões para o acertador dos 6 números sorteados.",
      drawInfo: "Consulte as datas e valores atualizados na unidade.",
      color: "from-green-600 to-green-800",
      textColor: "text-green-600",
      icon: "CircleDot" // Nome do ícone do Lucide
    },
    {
      id: "lotofacil",
      name: "Lotofácil",
      description: "Fácil de jogar e principalmente de ganhar. Escolha de 15 a 20 números.",
      drawInfo: "Sorteios diários. Consulte na unidade.",
      color: "from-purple-600 to-purple-800",
      textColor: "text-purple-600",
      icon: "Sparkles"
    },
    {
      id: "quina",
      name: "Quina",
      description: "Concorra a grandes prêmios acertando 5, 4, 3 ou 2 números.",
      drawInfo: "Participe presencialmente na Lotérica Leãozinho.",
      color: "from-blue-600 to-blue-800",
      textColor: "text-blue-600",
      icon: "Dice5"
    },
    {
      id: "lotomania",
      name: "Lotomania",
      description: "Fácil de ganhar e de jogar: escolha 50 números e ganhe acertando de 15 a 20 ou nenhum.",
      drawInfo: "Consulte as informações na unidade.",
      color: "from-orange-500 to-orange-700",
      textColor: "text-orange-500",
      icon: "Grid"
    },
    {
      id: "dupla-sena",
      name: "Dupla Sena",
      description: "Com o mesmo bilhete, você tem o dobro de chances de ganhar.",
      drawInfo: "Participe dos sorteios semanais.",
      color: "from-red-600 to-red-800",
      textColor: "text-red-600",
      icon: "Copy"
    },
    {
      id: "timemania",
      name: "Timemania",
      description: "A loteria para quem é apaixonado por futebol. Escolha seu time do coração.",
      drawInfo: "Apoie seu time e concorra a prêmios.",
      color: "from-yellow-500 to-yellow-700",
      textColor: "text-yellow-600",
      icon: "Trophy"
    },
    {
      id: "dia-de-sorte",
      name: "Dia de Sorte",
      description: "A loteria onde você aposta seus números da sorte e o seu mês favorito.",
      drawInfo: "Sorteios às terças, quintas e sábados.",
      color: "from-teal-500 to-teal-700",
      textColor: "text-teal-600",
      icon: "Calendar"
    },
    {
      id: "super-sete",
      name: "Super Sete",
      description: "A loteria com colunas e muito mais chances de ganhar.",
      drawInfo: "Consulte os dias de sorteio na unidade.",
      color: "from-indigo-600 to-indigo-800",
      textColor: "text-indigo-600",
      icon: "Hash"
    },
    {
      id: "+milionaria",
      name: "+Milionária",
      description: "A loteria com prêmio mínimo de 10 milhões de reais em cada sorteio.",
      drawInfo: "Toda semana uma nova chance. Consulte na unidade.",
      color: "from-amber-500 to-amber-700",
      textColor: "text-amber-600",
      icon: "Coins"
    }
  ],

  services: [
    {
      id: "apostas",
      name: "Apostas Lotéricas",
      description: "Faça suas apostas em todas as modalidades oficiais da Caixa.",
      icon: "Ticket"
    },
    {
      id: "boloes",
      name: "Bolões Oficiais",
      description: "Aumente suas chances de ganhar jogando em grupo com nossos bolões exclusivos.",
      icon: "Users"
    },
    {
      id: "contas",
      name: "Pagamento de Contas",
      description: "Pague água, luz, telefone, tributos e boletos bancários com rapidez.",
      icon: "Receipt"
    },
    {
      id: "saques",
      name: "Saques e Benefícios",
      description: "Realize saques de contas Caixa e benefícios sociais com segurança.",
      icon: "ArrowDownToLine"
    },
    {
      id: "depositos",
      name: "Depósitos",
      description: "Depósitos rápidos para contas da Caixa Econômica Federal.",
      icon: "ArrowUpFromLine"
    },
    {
      id: "recargas",
      name: "Recargas de Celular",
      description: "Créditos para todas as operadoras de forma instantânea.",
      icon: "Smartphone"
    },
    {
      id: "resultados",
      name: "Consulta de Resultados",
      description: "Confira se o seu bilhete foi premiado diretamente no nosso balcão.",
      icon: "Search"
    },
    {
      id: "presencial",
      name: "Atendimento Presencial",
      description: "Equipe preparada para te atender com agilidade e cordialidade.",
      icon: "Heart"
    }
  ],

  // URLs de imagens placeholder (Unsplash) para visual premium inicial
  // O usuário pode substituir por imagens locais na pasta assets/images/
  images: {
    hero: logo,
    about: logo,
    location: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800",
    featured: "https://images.unsplash.com/photo-1563013544-824ae14f4196?auto=format&fit=crop&q=80&w=1200"
  }
};

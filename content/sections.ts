/**
 * Conteúdo de seções — separado do layout.
 * Trocar copy aqui não exige mexer nos componentes.
 * [PLACEHOLDER] = dado real ainda não fornecido.
 */

export const site = {
  name: "Nacional Software",
  whatsappPhone: "5541997819114",
  whatsappDisplay: "(41) 9 9781-9114",
  whatsappMessage: "Quero conhecer melhor o trabalho da Nacional",
  email: "contato@nacionalsoftware.com.br", // [PLACEHOLDER]
  instagram: "https://instagram.com/nacionalsoftware", // [PLACEHOLDER]
};

/** Monta um link wa.me com mensagem pré-preenchida (mensagem padrão se nenhuma for passada). */
export const waLink = (message: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappPhone}?text=${encodeURIComponent(message)}`;

export const contact = {
  eyebrow: "Fale conosco",
  title: "Conheça onde executamos.",
  subtitle: "Onde estamos e como falar com a gente.",
  tabs: {
    location: {
      title: "Estamos em Curitiba",
      text: "Operamos do coração do Paraná, lado a lado com o Adapta, nosso parceiro de negócios. Aqui é onde decidimos, construímos e executamos.",
      addressLine1: "Av. República Argentina, 2056 — 13º andar",
      addressLine2: "Água Verde · Curitiba/PR · 80620-010",
      floor: "13º andar — Nacional Software House",
      mapsPlaceUrl:
        "https://www.google.com/maps/place/Av.+Rep.+Argentina,+2056+-+%C3%81gua+Verde,+Curitiba+-+PR,+80620-010/@-25.4643793,-49.2940655,17z/data=!3m1!4b1!4m6!3m5!1s0x94dce37b00c013eb:0x3ee3a124b14fd394!8m2!3d-25.4643793!4d-49.2914906",
      mapEmbed:
        "https://maps.google.com/maps?q=Av.%20Rep%C3%BAblica%20Argentina%2C%202056%20-%20%C3%81gua%20Verde%2C%20Curitiba%20-%20PR%2C%2080620-010&z=16&output=embed",
    },
    channels: {
      title: "Chega de esperar. Fale conosco.",
      items: [
        { kind: "WhatsApp", value: site.whatsappDisplay, href: waLink() },
        { kind: "E-mail", value: site.email, href: `mailto:${site.email}` },
        { kind: "Instagram", value: "@nacionalsoftware", href: site.instagram },
      ],
    },
  },
};

/* ───────────────────────── Adapta — Hub de Inovação ───────────────────────── */

export const adapta = {
  eyebrow: "Onde executamos",
  badge: "Partner oficial",
  title: "Dentro do Adapta, um hub de inovação.",
  lead: "A Nacional Software House é partner do Adapta — um hub de inovação que reúne soluções específicas para vários setores. Dividimos espaço, método e visão para transformar operação real em software.",
  logo: { src: "/adapta/logo.gif", alt: "Adapta — Hub de Inovação" },
  // verbos/curtos: o que o hub entrega por frente
  solutions: [
    {
      key: "tech",
      icon: "tech",
      label: "Tecnologia",
      text: "Plataformas, IA e produtos digitais sob medida.",
    },
    {
      key: "fin",
      icon: "fin",
      label: "Finanças",
      text: "Gestão, controle e inteligência financeira.",
    },
    {
      key: "log",
      icon: "log",
      label: "Logística",
      text: "Roteirização, rastreio e operação ponta a ponta.",
    },
    {
      key: "legal",
      icon: "legal",
      label: "Jurídico",
      text: "Automação de prazos, processos e petições.",
    },
    {
      key: "health",
      icon: "health",
      label: "Saúde",
      text: "Prontuário por voz e fluxos clínicos.",
    },
  ],
  stats: [
    { value: "1", suffix: "hub", label: "Inovação compartilhada" },
    { value: "6+", suffix: "", label: "Frentes de solução" },
    { value: "100%", suffix: "", label: "Operação brasileira" },
  ],
  space: {
    title: "O espaço onde tudo acontece",
    photos: [
      { src: "/espaco/espaco-1.jpg", label: "Sala de operação" },
      { src: "/espaco/espaco-2.jpg", label: "Sala de reunião" },
      { src: "/espaco/espaco-3.jpg", label: "O time" },
      { src: "/espaco/espaco-4.jpg", label: "Recepção" },
      { src: "/espaco/espaco-5.jpg", label: "Adapta" },
    ],
  },
};

/** Sites, apps e redes dos produtos do grupo. */
export const productLinks = {
  juridia: {
    site: "https://www.juridia.com.br/",
    app: "https://app.juridia.com.br/",
    instagram: "https://www.instagram.com/juridia.adv/",
    instagramHandle: "@juridia.adv",
  },
  healthVoice: {
    site: "https://healthvoice.com.br/",
    app: "https://app.healthvoice.com.br/",
    instagram: "https://www.instagram.com/_healthofc/",
    instagramHandle: "@_healthofc",
  },
};

export const stats = {
  eyebrow: "Software House com mais de",
  items: [
    {
      prefix: "+",
      value: 7000,
      label: "Downloads em apps próprios do Grupo",
      stores: true,
    },
    {
      prefix: "+",
      value: 25,
      label: "Anos de experiência no meio logístico",
    },
  ],
};

export const partners = {
  eyebrow: "Quem caminha com a gente",
  title: "Construímos sobre quem já é referência.",
  // Logos em PNG (public/apoio) exibidos em tiles claros dentro do slider.
  items: [
    { name: "Asaas", src: "/apoio/1.png" },
    { name: "Oracle Cloud Infrastructure", src: "/apoio/2.png" },
    { name: "JAS LOG", src: "/apoio/3.png" },
    { name: "AWS", src: "/apoio/4.png" },
    { name: "Claude", src: "/apoio/5.png" },
    { name: "Integra Logística", src: "/apoio/6.png" },
    { name: "IBM", src: "/apoio/7.png" },
    { name: "NVIDIA", src: "/apoio/8.png" },
    { name: "Microsoft", src: "/apoio/9.png" },
  ],
};

/* ───────────────────────── Time da Nacional ───────────────────────── */

export type Member = {
  slug: string;
  name: string;
  role: string; // CEO / COO / CTO
  roleFull: string;
  number: string; // "01" — número de "carro"
  quote: string;
  image: string; // /time/<slug>.svg (trocar por foto real)
  accent: string; // cor de destaque (dentro do verde/amarelo da marca)
  bio: {
    tagline: string;
    paragraphs: string[];
    principles: { title: string; text: string }[];
    sennaQuote: string;
    sennaContext: string;
    facts: { label: string; value: string }[];
  };
};

export const team = {
  eyebrow: "Time da Nacional",
  sectionNum: "06 — O time",
  title: "Quem pilota a Nacional.",
  subtitle:
    "Três cabeças, uma só linha de chegada: tecnologia brasileira que faz o cliente lucrar. A mesma obsessão por décimos que o Senna tinha na pista.",
  members: [
    {
      slug: "joao-stel",
      name: "João Stel",
      role: "CEO",
      roleFull: "Desenvolvedor, Fundador e Especialista em Negócios Digitais",
      number: "01",
      quote:
        "Um programador que só “aperta botão” e não entende de negócio é inútil.",
      image: "/image/joao.png",
      accent: "#00e676",
      bio: {
        tagline: "O fundador que escreve código pensando em margem.",
        paragraphs: [
          "João Stel fundou a Nacional Software com uma convicção incômoda: boa parte do software do mercado é tecnicamente correto e comercialmente inútil. Para ele, código que não move um número do cliente é só custo bem escrito.",
          "Desenvolvedor de formação e empreendedor por vocação, João transita entre a arquitetura de um sistema e o resultado de quem vai usá-lo. É essa ponte — entre o que dá pra construir e o que de fato gera dinheiro — que define como a Nacional projeta cada produto.",
          "Como Senna estudava cada curva antes de acelerar, João estuda cada gargalo do negócio antes de escrever a primeira linha. A velocidade vem depois. A direção vem primeiro.",
        ],
        principles: [
          { title: "Negócio antes do framework", text: "A escolha técnica serve ao resultado do cliente — nunca o contrário." },
          { title: "Margem é a métrica", text: "Todo recurso entregue precisa defender tempo, custo ou receita." },
          { title: "Sob medida, sempre", text: "Template genérico resolve o problema de quem fez, não de quem usa." },
        ],
        sennaQuote:
          "Não importa quanto custe ou quanto trabalho dê, vou continuar a tentar.",
        sennaContext:
          "A obsessão do Senna por melhorar décimo a décimo é a mesma que João aplica a cada release.",
        facts: [
          { label: "Função", value: "CEO & Fundador" },
          { label: "Foco", value: "Negócios digitais" },
          { label: "Lema", value: "Código com propósito" },
        ],
      },
    },
    {
      slug: "mateus-arceno",
      name: "Mateus Arceno",
      role: "COO",
      roleFull: "Empresário, Consultor, Especialista em Processos, Negócio e Pessoas",
      number: "02",
      quote:
        "Sistema “engessado”, que não se adapta a cada cliente, é um negócio ruim.",
      image: "/image/Mateus.png",
      accent: "#ffd900",
      bio: {
        tagline: "O operador que transforma processo em vantagem.",
        paragraphs: [
          "Mateus Arceno enxerga a empresa do cliente como um circuito: cada processo é uma curva que pode ser feita mais rápida, mais segura e mais barata. Empresário e consultor, ele traduz a bagunça da operação real em fluxos que as pessoas conseguem seguir.",
          "Sua tese é simples e inegociável: software bom é o que se molda ao negócio, e não o contrário. Quando uma ferramenta obriga a empresa a mudar tudo pra se encaixar, o problema não é o cliente — é o produto.",
          "É Mateus quem garante que a engenharia da Nacional aterrisse na realidade de quem opera. Como a equipe de boxes que faz o piloto voar, ele afina pessoas, processos e prazos pra tecnologia entregar no tempo certo.",
        ],
        principles: [
          { title: "Adaptável por princípio", text: "Cada cliente opera de um jeito — o sistema respeita isso." },
          { title: "Pessoas no centro", text: "Processo só funciona quando quem executa entende e adota." },
          { title: "Eficiência que se sente", text: "Tirar atrito da operação é o resultado que aparece no dia a dia." },
        ],
        sennaQuote:
          "Se você não tenta mais que os outros, nunca vai ser melhor que eles.",
        sennaContext:
          "O cuidado do Senna com a preparação fora da pista é o mesmo que Mateus tem com processos e pessoas.",
        facts: [
          { label: "Função", value: "COO" },
          { label: "Foco", value: "Processos & Pessoas" },
          { label: "Lema", value: "Adaptar pra vencer" },
        ],
      },
    },
    {
      slug: "gabriel-fernandes",
      name: "Gabriel Fernandes",
      role: "CTO",
      roleFull: "Diretor de Tecnologia",
      number: "03",
      quote:
        "Um software tem que ajudar o cliente a lucrar mais ou a diminuir custos.",
      image: "/image/Gabriel.png",
      accent: "#2dd4bf",
      bio: {
        tagline: "O engenheiro que mede tudo em lucro e custo.",
        paragraphs: [
          "Gabriel Fernandes lidera a tecnologia da Nacional com um filtro único pra qualquer decisão de arquitetura: isso vai fazer o cliente ganhar mais ou gastar menos? Se a resposta for não, não entra no roadmap.",
          "Pra Gabriel, performance, segurança e escalabilidade não são vaidade de engenheiro — são alavancas financeiras. Sistema rápido vende mais; sistema confiável evita perdas; integração bem-feita elimina horas de trabalho manual que custam caro.",
          "É a mentalidade de quem trata cada milissegundo como Senna tratava cada décimo de segundo: o detalhe técnico que ninguém vê é exatamente o que separa o resultado bom do extraordinário.",
        ],
        principles: [
          { title: "ROI em cada linha", text: "Tecnologia precisa se pagar — em receita ou em economia." },
          { title: "Confiável por padrão", text: "Sistema que cai custa caro; estabilidade é requisito, não bônus." },
          { title: "Escala sem desperdício", text: "Cresce com o negócio sem multiplicar o custo de operação." },
        ],
        sennaQuote:
          "Eu me dedico ao detalhe — é nele que está a diferença.",
        sennaContext:
          "A busca de Senna pelo detalhe invisível é a mesma que Gabriel aplica à engenharia.",
        facts: [
          { label: "Função", value: "CTO" },
          { label: "Foco", value: "Engenharia & ROI" },
          { label: "Lema", value: "Lucrar mais, custar menos" },
        ],
      },
    },
  ] as Member[],
};

export type CTA = { label: string; href: string };

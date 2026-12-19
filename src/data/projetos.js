import imgVita from '../assets/projetos-vita-inspirata.webp'
import imgCrisma from '../assets/projetos-crismaapp.webp'
import imgPortfolio from '../assets/projetos-portfolio.webp'
import imgTrackrun from '../assets/projetos-trackrun.webp'

// Projetos exibidos na seção Projetos (cards) e nas páginas /projetos/:slug.
// Ordem do array = ordem dos cards.
//
// Campos:
// - slug: o final do endereço da página de detalhe (/projetos/vita-inspirata)
// - imagem / alt: imagem do card e do topo da página de detalhe
// - status: 'Implementado' (selo verde) ou 'Em andamento' (selo âmbar)
// - resumo: uma frase, mostrada no card
// - stack: tags de tecnologia
// - links: botões da lateral "Veja o projeto". O label 'GitHub' vira
//   "Ver código" com o ícone do GitHub; os outros usam o ícone de link externo.
//   Lista vazia = sem botões (a lateral mostra a nota, se houver)
// - nota: aviso curto na lateral, abaixo dos botões
// - infos: pares [rótulo, valor] da lateral
// - problema / feito / destaques / desafios / resultado: seções da página.
//   problema e resultado são texto; as outras são listas. Se faltar, a seção some.
export const projetos = [
  {
    slug: 'vita-inspirata',
    titulo: 'Vita Inspirata',
    imagem: imgVita,
    alt: 'Página inicial do site Vita Inspirata',
    status: 'Implementado',
    resumo: 'Site católico de evangelização para jovens, feito sozinho do planejamento e da identidade visual ao domínio próprio.',
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'Markdown', 'Cloudflare'],
    // Repositório privado: só links para o site e o Instagram
    links: [
      { label: 'Ver site', url: 'https://vitainspirata.com.br', principal: true },
      { label: 'Instagram', url: 'https://www.instagram.com/vita.inspirata/' },
    ],
    nota: 'Repositório privado: só o site é público.',
    infos: [
      ['Período', 'Nov. a dez. de 2026 (no ar desde 10/12)'],
      ['Papel', 'Tudo: planejamento, textos, identidade visual, código, publicação e divulgação'],
      ['Forma de trabalho', 'Mais de 80 PRs e 35 decisões registradas'],
    ],
    problema: 'Faltava um lugar simples e confiável para jovens católicos lerem sobre a fé: reflexões semanais sobre o Evangelho do domingo, espiritualidade, histórias de santos e artigos que explicam a fé de forma simples, sempre com fontes oficiais.',
    feito: [
      'Astro 7 com TypeScript em modo strict e Tailwind CSS 4',
      'Textos em Markdown com Content Collections e validação do cabeçalho de cada texto',
      'Build e publicação automáticos na Cloudflare a cada merge na main',
      'Domínio próprio com DNS na Cloudflare, redirecionamento do www e HTTPS',
    ],
    destaques: [
      'Rascunhos que aparecem no ambiente local e nunca no site publicado',
      'Página inicial com uma estrada animada que acompanha a rolagem (a estrada de Emaús, tema do projeto)',
      'Card de compartilhamento próprio para cada texto, no WhatsApp e no LinkedIn',
      'Sitemap gerado no build, endereço canônico e robots.txt',
      'Sem rastreadores; fontes servidas pelo próprio site',
      'Contraste, texto alternativo nas imagens e navegação por teclado',
    ],
    desafios: [
      'Aprender Astro e TypeScript fazendo: do zero ao site no ar em cerca de um mês de código',
      'Publicar de verdade: domínio, DNS, www e o build automático da Cloudflare',
      'No dia da estreia, o botão de merge do GitHub falhou; resolvi pelo terminal com um merge local e push',
      'Fluxo editorial com fontes oficiais, créditos das imagens e regras de direitos autorais',
    ],
    resultado: 'Site no ar em vitainspirata.com.br, com mais de 80 pull requests, cada um com descrição e roteiro de teste. Usei a IA (Claude) como par de programação e revisora; as decisões de conteúdo, design e tecnologia foram minhas.',
  },
  {
    slug: 'crisma-app',
    titulo: 'CrismaApp',
    imagem: imgCrisma,
    alt: 'Telas do aplicativo CrismaApp em quatro celulares',
    status: 'Implementado',
    resumo: 'App mobile que trocou a chamada em papel dos encontros de Crisma por chamada digital, feito em equipe de 4 pessoas.',
    stack: ['React Native', 'Expo', 'Firebase'],
    links: [
      { label: 'GitHub', url: 'https://github.com/ManewJ/crisma-app-entrega', principal: true },
      { label: 'Baixar APK', url: 'https://expo.dev/accounts/manoeljustino86/projects/crisma-app/builds/e4fb31d3-317e-4949-b9ea-7c86af29ca93' },
    ],
    infos: [
      ['Período', 'Jul. de 2026'],
      ['Contexto', 'Projeto final do curso de Sistemas para Internet (UNIESP)'],
      ['Equipe', '4 pessoas'],
    ],
    problema: 'Nas paróquias de João Pessoa, a chamada dos encontros de Crisma era feita em papel, levava até 15 minutos por encontro e estava sujeita a erros e perda de informação. As inscrições eram presenciais: o crismando precisava ir até a igreja para se cadastrar.',
    feito: [
      'Login e cadastro com autenticação real (Firebase Auth)',
      'Inscrição de crismandos e catequistas',
      'Chamada digital por turma em tempo real (Firestore)',
      'Controle automático de frequência e consulta de faltas',
    ],
    destaques: [
      'React Native com Expo e React Navigation',
      'APK publicado via EAS',
    ],
    desafios: [
      'Trabalhar com mobile pela primeira vez: React Native, Expo Go e JavaScript, tudo novo para mim',
      'Trabalhar em grupo: o projeto não dependia só do meu tempo, e o ritmo dependia dos outros. Poderíamos ter terminado mais rápido, mas foi um aprendizado muito bom',
    ],
    resultado: 'Chamada e inscrição passaram a ser feitas pelo celular, com o APK publicado via EAS.',
  },
  {
    slug: 'portfolio',
    titulo: 'Portfólio pessoal',
    imagem: imgPortfolio,
    alt: 'Página inicial deste portfólio',
    status: 'Implementado',
    resumo: 'Este site, construído em etapas, com uma branch e um pull request por etapa e deploy contínuo na Vercel.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
    links: [
      { label: 'GitHub', url: 'https://github.com/ManewJ/portfolio-manoel', principal: true },
    ],
    infos: [
      ['Período', 'Jul. a dez. de 2026'],
      ['Forma de trabalho', 'Uma branch e um PR por etapa, com Conventional Commits'],
    ],
    problema: 'Eu precisava de uma vitrine profissional que mostrasse também como eu trabalho, e não só o que eu fiz.',
    feito: [
      'Componentes reutilizáveis e dados separados do layout',
      'Hooks próprios com Intersection Observer: revelação ao rolar e seção ativa na navbar',
      'Navbar fixa com menu de celular acessível',
      'Logo animado em SVG puro, parado para quem pede menos movimento',
    ],
    destaques: [
      'ARIA, contraste dentro da WCAG e prefers-reduced-motion',
      'Análise de qualidade com SonarCloud em cada PR',
      'Imagem de compartilhamento e meta tags Open Graph',
    ],
    desafios: [
      'O menu de celular fazia a página pular e parar no lugar errado ao fechar (layout shift); resolvi deixando o painel por cima do conteúdo',
      'Os selos de status tinham contraste abaixo do mínimo no tema claro; medi (4,1:1) e ajustei até passar de 4,5:1 (5,9:1)',
    ],
    resultado: 'Site no ar com deploy contínuo: cada merge na main é publicado sozinho, e cada PR ganha uma prévia.',
  },
  {
    slug: 'trackrun',
    titulo: 'TrackRun',
    imagem: imgTrackrun,
    alt: 'Capa do TrackRun com o aviso "Nova versão em construção"',
    status: 'Em andamento',
    resumo: 'App para atletas e treinadores registrarem e acompanharem treinos de corrida, sem os relatos se perderem no WhatsApp.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
    // Sem links por enquanto: o app está sendo reformulado. O botão "Ver código"
    // volta quando a nova versão estiver pronta.
    links: [],
    nota: 'O TrackRun está sendo reformulado. O código será liberado quando a nova versão ficar pronta.',
    infos: [
      ['Status', 'Em desenvolvimento, com entregas por fase'],
    ],
    problema: 'Como atleta, eu mandava o relato do treino pelo WhatsApp para a minha treinadora e a mensagem se perdia no meio da conversa. Como Personal Trainer há 9 anos, vejo o mesmo problema do outro lado.',
    feito: [
      'Registro de treino sem depender de chat: distância, tempo, sensação e observações',
      'Autenticação completa: login, cadastro e dados salvos em banco PostgreSQL (Supabase)',
      'Perfil de atleta ou profissional escolhido no cadastro, com experiências diferentes',
    ],
  },
]

// Procura um projeto pelo slug (usado na página de detalhe).
export function buscarProjeto(slug) {
  return projetos.find((projeto) => projeto.slug === slug)
}

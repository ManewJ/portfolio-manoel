// Projetos exibidos na seção Projetos, na ordem em que aparecem.
// status: 'Implementado' (selo verde) ou 'Em andamento' (selo âmbar).
// links: lista vazia esconde os botões do card. O label 'GitHub' vira
// "Ver código" com o ícone do GitHub; os outros usam o ícone de link externo.
export const projetos = [
  {
    titulo: 'Vita Inspirata',
    status: 'Implementado',
    descricao: 'Site católico de evangelização para jovens, com reflexões semanais sobre o Evangelho, feito sozinho do planejamento e da identidade visual ao domínio próprio. Astro, TypeScript e Tailwind CSS, com textos em Markdown e publicação automática na Cloudflare a cada merge.',
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'Markdown', 'Cloudflare'],
    // Repositório privado: só links para o site e o Instagram
    links: [
      { label: 'Ver site', url: 'https://vitainspirata.com.br' },
      { label: 'Instagram', url: 'https://www.instagram.com/vita.inspirata/' },
    ],
  },
  {
    titulo: 'CrismaApp',
    status: 'Implementado',
    descricao: 'App mobile para gestão de grupos de Crisma, desenvolvido em equipe de 4 pessoas.',
    stack: ['React Native', 'Expo', 'Firebase'],
    links: [
      { label: 'GitHub', url: 'https://github.com/ManewJ/crisma-app-entrega' },
      { label: 'APK', url: 'https://expo.dev/accounts/manoeljustino86/projects/crisma-app/builds/e4fb31d3-317e-4949-b9ea-7c86af29ca93' },
    ],
  },
  {
    titulo: 'Portfólio pessoal',
    status: 'Implementado',
    descricao: 'Este site, construído em etapas: uma branch e um PR por etapa, componentes reutilizáveis, dados separados do layout, hooks próprios com Intersection Observer, navbar acessível e deploy contínuo na Vercel.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
    links: [
      { label: 'GitHub', url: 'https://github.com/ManewJ/portfolio-manoel' },
    ],
  },
  {
    titulo: 'TrackRun',
    status: 'Em andamento',
    descricao: 'App de registro de treinos de corrida, nascido de um problema real: relatos de treino se perdendo no WhatsApp. Atualmente em desenvolvimento o painel do treinador — visualização dos treinos dos atletas e envio de feedbacks.',
    stack: ['React', 'Vite', 'Tailwind', 'Supabase'],
    links: [],
  },
]

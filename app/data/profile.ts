/**
 * Fonte unica de verdade do conteudo da pagina.
 *
 * Esta NAO e uma pagina de portfolio ("onde eu trabalhei"), e sim uma pagina
 * de solucoes: o que Edilson resolve, para quem, e como ele trabalha. O
 * publico e time tecnico contratando um senior/lider.
 *
 * Tudo aqui e estatico e resolvido em build-time — nenhuma requisicao em
 * runtime, nenhum impacto no LCP. Para atualizar a pagina, edite este arquivo.
 */

export interface Solution {
  /** Slug estavel — key de lista e ancora. */
  id: string
  index: string
  /** O titulo e a SOLUCAO, nao a tecnologia. */
  title: string
  /** A dor que o time sente hoje. Escrita do ponto de vista de quem contrata. */
  pain: string
  /** O que ele entrega para resolver. Concreto, verificavel. */
  delivery: string
  /** Entregaveis concretos — o que aparece no fim do trabalho. */
  outcomes: string[]
  /** Ferramentas usadas. Secundario ao problema, mas o time tecnico quer ver. */
  stack: string[]
  icon: string
}

export interface SkillGroup {
  label: string
  items: string[]
}

export interface Principle {
  title: string
  body: string
}

export const profile = {
  name: 'Edilson Almeida',
  shortName: 'Edilson',
  initials: 'EA',
  title: 'Líder Técnico & Engenheiro Full Stack Sênior',
  focus: 'IA & Web',
  location: 'Feira de Santana, BA — Brasil',
  availability: 'Disponível para remoto',

  /** O headline. Promessa de resultado, não descrição de cargo. */
  headline: 'Levo software de IA do protótipo à produção.',

  /**
   * O subtítulo. Diz o que resolve e para quem — sem currículo,
   * sem adjetivo vazio.
   */
  intro:
    'Ajudo times a transformar ideias de IA em produto que aguenta usuário real: '
    + 'arquitetura que cresce sem reescrita, APIs documentadas, interfaces rápidas '
    + 'e a disciplina de engenharia que evita o retrabalho de seis meses depois.',

  /** Parágrafos da seção "Como trabalho". Primeira pessoa, direto. */
  about: [
    'Sou engenheiro full stack e líder técnico. Na prática, isso significa que assumo '
    + 'um problema de ponta a ponta — do desenho do banco à interface que o usuário toca — '
    + 'e respondo pelo resultado, não por uma camada isolada.',

    'Meu foco está onde a IA encontra produto de verdade: pipelines RAG, busca semântica, '
    + 'respostas em streaming e todo o trabalho menos glamouroso que faz isso rodar de forma '
    + 'estável — autenticação, permissão, observabilidade, CI que reprova o que precisa reprovar.',

    'Também lidero: reviso código, defino padrão e formo gente. Um time que entende a decisão '
    + 'entrega melhor do que um time que só recebe a tarefa pronta.',
  ],

  contact: {
    email: 'edifilho1409@outlook.com',
    phone: '+55 (75) 99163-6913',
    whatsapp: 'https://wa.me/5575991636913',
    github: 'https://github.com/diinhoalmeida',
    githubHandle: 'diinhoalmeida',
    linkedin: 'https://www.linkedin.com/in/diinhoalmeida',
    linkedinHandle: 'in/diinhoalmeida',
  },
} as const

/**
 * As solucoes oferecidas.
 *
 * Cada uma nasce de uma capacidade real da stack, mas e escrita como
 * PROBLEMA DO CLIENTE — nao como lista de tecnologia. O time tecnico que le
 * quer saber "isso resolve minha dor?", nao "quantos frameworks ele conhece".
 */
export const solutions: Solution[] = [
  {
    id: 'ia-produto',
    index: '01',
    title: 'IA que vira produto, não demo',
    pain:
      'O protótipo com LLM impressionou na reunião, mas trava com usuário real: '
      + 'resposta lenta, custo imprevisível, e nenhuma garantia de que a informação veio '
      + 'da base da empresa em vez da imaginação do modelo.',
    delivery:
      'Construo a camada que falta entre a API do modelo e o produto: busca semântica sobre '
      + 'os documentos da empresa com pgvector, respostas em streaming para a interface não '
      + 'ficar parada, e controle de custo e contexto por requisição.',
    outcomes: [
      'Pipeline RAG com embeddings e busca vetorial sobre a base própria',
      'Streaming de resposta token a token via SSE',
      'Integração multi-provedor (OpenAI, Gemini, Claude) sem amarrar o produto a um só',
      'Histórico persistente e rastreável de cada conversa',
    ],
    stack: ['pgvector', 'OpenAI', 'Google GenAI', 'Anthropic SDK', 'SSE', 'PostgreSQL'],
    icon: 'lucide:brain-circuit',
  },
  {
    id: 'backend',
    index: '02',
    title: 'Back-end que aguenta crescer',
    pain:
      'A API cresceu sem plano: rotas duplicadas, regra de negócio espalhada, ninguém sabe '
      + 'qual endpoint ainda é usado. Cada feature nova custa mais que a anterior.',
    delivery:
      'Desenho a API do contrato para dentro — schema relacional coerente, validação na borda '
      + 'e documentação que nasce junto do código. O resultado é um back-end onde adicionar '
      + 'a próxima feature custa igual à última.',
    outcomes: [
      'API REST documentada, com contrato explícito para o front consumir',
      'Modelagem relacional com integridade garantida no banco, não na aplicação',
      'Autenticação e autorização por rota, incluindo sessão híbrida JWT + Firebase',
      'Validação de entrada e saída com tipos compartilhados entre front e back',
    ],
    stack: ['Node.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Zod', 'Swagger'],
    icon: 'lucide:server',
  },
  {
    id: 'frontend',
    index: '03',
    title: 'Interface rápida e consistente',
    pain:
      'Cada tela parece de um produto diferente, o mesmo botão foi reescrito seis vezes, '
      + 'e a página demora para responder ao primeiro clique.',
    delivery:
      'Monto a base que faltava: biblioteca de componentes com um dono só, estado previsível '
      + 'e performance tratada como requisito — não como ajuste de última hora antes do lançamento.',
    outcomes: [
      'Design system em código, com componentes reutilizáveis e acessíveis',
      'Estado global previsível, sem re-render em cascata',
      'Interfaces complexas: chat em tempo real, editor rich text, dashboards',
      'Métricas de performance verificadas, não estimadas',
    ],
    stack: ['React 18', 'Nuxt 4', 'Vue 3', 'Next.js', 'TypeScript', 'Tailwind CSS', 'TipTap'],
    icon: 'lucide:layout-dashboard',
  },
  {
    id: 'entrega',
    index: '04',
    title: 'Entrega contínua e confiável',
    pain:
      'O deploy é manual e dá medo. Ninguém sabe ao certo o que foi para produção, '
      + 'e quando quebra, a descoberta vem pelo cliente.',
    delivery:
      'Automatizo o caminho do commit até produção, com ambientes isolados e portões que '
      + 'barram o que não deveria passar. Deploy vira rotina, não evento.',
    outcomes: [
      'Pipeline CI/CD com typecheck, lint e testes barrando merge quebrado',
      'Ambientes de desenvolvimento e produção isolados de verdade',
      'Deploy automático a cada merge, com rollback previsível',
      'Testes onde o risco está — não cobertura por número',
    ],
    stack: ['GitHub Actions', 'Docker', 'Vitest', 'Jest', 'Playwright', 'AWS', 'DigitalOcean'],
    icon: 'lucide:git-branch',
  },
  {
    id: 'lideranca',
    index: '05',
    title: 'Liderança técnica e mentoria',
    pain:
      'O time entrega, mas cada um do seu jeito. As decisões de arquitetura moram na cabeça '
      + 'de uma pessoa só, e a revisão de código virou carimbo.',
    delivery:
      'Assumo a direção técnica: defino padrão, faço revisão que ensina e documento a decisão — '
      + 'não só o resultado. O objetivo é um time que decide bem sem depender de mim.',
    outcomes: [
      'Padrões de código e arquitetura escritos e acordados com o time',
      'Code review como ferramenta de formação, não de aprovação',
      'Decisões técnicas documentadas com o porquê, não apenas o quê',
      'Onboarding que reduz o tempo até o primeiro commit útil',
    ],
    stack: ['Arquitetura', 'Code Review', 'Mentoria', 'Documentação técnica'],
    icon: 'lucide:users',
  },
]

/**
 * Como o trabalho acontece. Responde a pergunta que todo contratante tem
 * antes de chamar: "como vai ser trabalhar com essa pessoa?"
 */
export const principles: Principle[] = [
  {
    title: 'Começo pelo problema',
    body:
      'Antes de escolher a ferramenta, entendo o que precisa ser verdade no fim. '
      + 'Tecnologia é consequência da decisão, não o ponto de partida.',
  },
  {
    title: 'Entrego em fatias',
    body:
      'Prefiro uma parte funcionando em produção a um sistema inteiro em teoria. '
      + 'Cada fatia entregue diminui o risco da próxima.',
  },
  {
    title: 'Escrevo para quem vem depois',
    body:
      'Tipagem estrita desde o primeiro commit, teste onde o risco mora e comentário '
      + 'que explica o porquê. Custa horas agora e economiza semanas depois.',
  },
  {
    title: 'Falo claro sobre trade-off',
    body:
      'Toda decisão técnica cobra um preço. Digo qual é antes, não quando a conta chega.',
  },
]

/**
 * Stack agrupada por camada, nao por "nivel de proficiencia" —
 * barrinha de 85% nao significa nada para quem le.
 */
export const skills: SkillGroup[] = [
  {
    label: 'Frontend',
    items: ['React 18', 'Nuxt 4', 'Vue 3', 'Next.js', 'Angular', 'TypeScript', 'Tailwind CSS', 'TipTap'],
  },
  {
    label: 'Backend & IA',
    items: ['Node.js', 'NestJS', 'Express', 'OpenAI API', 'Google GenAI', 'Anthropic SDK', 'RAG', 'pgvector', 'SSE'],
  },
  {
    label: 'Dados & Cloud',
    items: ['PostgreSQL', 'Prisma ORM', 'MySQL', 'DigitalOcean', 'AWS', 'Firebase', 'Docker'],
  },
  {
    label: 'Engenharia',
    items: ['CI/CD', 'GitHub Actions', 'Vitest', 'Jest', 'Playwright', 'Code Review', 'Arquitetura'],
  },
]

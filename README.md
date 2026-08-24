# Edilson Almeida — Landing de Soluções

Landing page de **Edilson Almeida**, Líder Técnico & Engenheiro Full Stack Sênior.

Não é um portfólio de projetos: a página é organizada em torno das **soluções**
que ele entrega — o problema que o time enfrenta, o que é entregue para
resolver, e os entregáveis concretos de cada frente.

## Stack

| Camada | Tecnologia | Versão |
|---|---|---|
| Framework | Nuxt | 4.5.x (SSG / pré-renderizado) |
| UI | Vue | 3.5+ (Composition API + `<script setup>`) |
| Linguagem | TypeScript | strict mode |
| Estilização | Tailwind CSS | 4.x (via `@tailwindcss/vite`) |
| Ícones | Lucide | SVG offline (`@nuxt/icon`, sem CDN) |
| Segurança | nuxt-security | CSP, HSTS, headers |
| Testes | Vitest | — |
| Linter | ESLint | `@antfu/eslint-config` |
| Gerenciador | pnpm | — |

Sem biblioteca de estado global: o único estado da página é o tema, que cabe
em um `useState`.

## Qualidade

Medido com Lighthouse sobre o build de produção:

| | Performance | Acessibilidade | Boas Práticas | SEO |
|---|---|---|---|---|
| Desktop | 100 | 100 | 100 | 100 |
| Mobile | 97 | 100 | 100 | 100 |

Decisões que sustentam esses números:

- **Pré-renderização total** — o visitante recebe HTML pronto, sem esperar servidor.
- **Hidratação preguiçosa** — só o hero hidrata de imediato; as demais seções
  esperam entrar em tela (`hydrate-on-visible`), o que mantém o TBT baixo.
- **Fontes self-hosted** — subset latin, `woff2`, pré-carregadas. Zero request externo.
- **CLS 0** — tipografia fluida com `clamp()`, sem reflow no carregamento.
- **Contraste AA em ambos os temas** — a escala do tema escuro é deslocada um
  degrau para cima, porque o mesmo cinza não passa nos dois fundos.
- **`prefers-reduced-motion`** respeitado, com degradação graciosa se o JS falhar.

## Como rodar

```bash
# Instalar dependências
pnpm install

# Dev server (localhost:3000)
pnpm dev

# Rodar testes
pnpm test

# Lint
pnpm lint

# Build de produção
pnpm build
```

## Editar o conteúdo

Todo o conteúdo da página vive em um arquivo só, tipado:

```
app/data/profile.ts
```

Lá estão o perfil, as soluções (`solutions`), os princípios de trabalho
(`principles`) e a stack (`skills`). Os testes em `profile.test.ts` travam os
invariantes que a UI assume — ids únicos, contatos bem formados, toda solução
com dor, entrega e entregáveis.

## Variáveis de ambiente

```bash
cp .env.example .env
```

`NUXT_PUBLIC_APP_URL` define o domínio usado no canonical e nas URLs absolutas
do Open Graph. As variáveis são validadas no boot
(`server/plugins/validate-env.ts`); em produção o app recusa subir se uma chave
crítica declarada como obrigatória estiver ausente.

## Estrutura

```
app/
  assets/css/main.css      — Tailwind v4, tokens de design e temas
  components/
    layout/                — Header e footer
    sections/              — Uma seção da página por componente
    ui/                    — Primitivos reutilizáveis
  composables/
    useTheme.ts            — Tema claro/escuro com persistência
    useReveal.ts           — Revelação na entrada do viewport
  data/profile.ts          — Fonte única de verdade do conteúdo
  layouts/default.vue      — Layout padrão
  pages/index.vue          — Página raiz e SEO/JSON-LD
server/
  plugins/validate-env.ts  — Validação de env no boot
```

import process from 'node:process'
import tailwindcss from '@tailwindcss/vite'

/**
 * Script de boot, sincrono no <head>, ANTES do primeiro paint.
 *
 * Faz duas coisas:
 *
 * 1. Tema — le a preferencia salva (ou a do sistema) e aplica `.dark` no
 *    <html> imediatamente. Sem isto, a pagina pinta em claro e pisca para
 *    escuro na hidratacao: o Lighthouse nao mede, mas todo usuario ve.
 *
 * 2. `js-reveal` — sinaliza ao CSS que o JS esta vivo e vai animar a entrada
 *    dos elementos. So com esta classe o CSS esconde os `.reveal`. Se o JS
 *    falhar ou for bloqueado, a classe nunca aparece e todo o conteudo fica
 *    visivel — degradacao graciosa em vez de pagina em branco.
 *
 * O try/catch cobre o localStorage, que lanca em modo privado em alguns
 * navegadores. Um tema errado e melhor que uma pagina quebrada.
 */
const bootScript = `(function(){var e=document.documentElement;e.classList.add('js-reveal');try{var s=localStorage.getItem('ea-theme');var d=s?s==='dark':matchMedia('(prefers-color-scheme:dark)').matches;if(d)e.classList.add('dark')}catch(_){}})()`

/**
 * Prefixo da aplicacao.
 *
 * O GitHub Pages serve o site em usuario.github.io/<repo>, entao todo caminho
 * absoluto precisa carregar a subpasta. O Nuxt resolve isso sozinho para os
 * assets que ele mesmo emite, mas nao para os links que escrevemos a mao no
 * `head` — favicon e preload de fonte. Este valor cobre esses casos.
 *
 * Sempre termina em barra, para concatenar sem duplicar separador.
 */
const rawBase = process.env.NUXT_APP_BASE_URL || '/'
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

export default defineNuxtConfig({
  compatibilityDate: '2026-08-24',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],

  typescript: {
    strict: true,
  },

  app: {
    // O GitHub Pages serve o site em usuario.github.io/<repo>, entao os
    // assets precisam do prefixo da subpasta. O workflow injeta o valor via
    // NUXT_APP_BASE_URL; em dev e em dominio proprio ele fica '/'.
    baseURL: base,

    head: {
      htmlAttrs: { lang: 'pt-BR' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        // Informa ao navegador que a pagina suporta os dois temas — a UI
        // nativa (scrollbar, campos de formulario) acompanha.
        { name: 'color-scheme', content: 'light dark' },
        // A cor da barra do navegador no mobile acompanha o tema.
        { name: 'theme-color', content: '#fbfbfa', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#141414', media: '(prefers-color-scheme: dark)' },
      ],
      link: [
        // `base` garante que os caminhos absolutos abaixo respeitem a
        // subpasta quando o site e servido em usuario.github.io/<repo>.
        { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` },
        { rel: 'shortcut icon', href: `${base}favicon.ico` },
        // As fontes sao o recurso critico da pagina: pre-carregadas para
        // entrarem no mesmo round-trip do CSS, evitando swap tardio.
        {
          rel: 'preload',
          as: 'font',
          type: 'font/woff2',
          href: `${base}fonts/instrument-sans-var.woff2`,
          crossorigin: 'anonymous',
        },
        {
          rel: 'preload',
          as: 'font',
          type: 'font/woff2',
          href: `${base}fonts/geist-mono-var.woff2`,
          crossorigin: 'anonymous',
        },
      ],
      script: [{ innerHTML: bootScript, tagPosition: 'head' }],
    },
  },

  // Pinia foi removido de proposito: este site nao tem estado global — o unico
  // estado e o tema, que cabe num useState. Manter o modulo custaria ~15KB de
  // JS e tempo de bootstrap por nada.
  modules: ['nuxt-security', '@nuxt/icon'],

  // Icones — tudo offline, sem chamada externa.
  icon: {
    provider: 'none',
    fallbackToApi: false,
    serverBundle: { collections: ['lucide'], remote: false },
    clientBundle: { scan: true },
    mode: 'svg',
  },

  security: {
    headers: {
      contentSecurityPolicy: {
        // 'unsafe-inline' e necessario para o script de tema e o JSON-LD,
        // ambos gerados por nos. Nenhuma origem externa e permitida.
        'script-src': ['\'self\'', '\'unsafe-inline\''],
        'img-src': ['\'self\'', 'data:'],
        'font-src': ['\'self\''],
        'connect-src': ['\'self\''],
        'frame-ancestors': ['\'none\''],
      },
      crossOriginEmbedderPolicy: 'unsafe-none',
      xFrameOptions: 'DENY',
      strictTransportSecurity: {
        maxAge: 31536000,
        includeSubdomains: true,
      },
    },
    rateLimiter: false,
    corsHandler: false,
  },

  components: [
    { path: '~/components', pathPrefix: false },
  ],

  runtimeConfig: {
    jwtSecret: '',
    resendApiKey: '',
    resendFrom: '',
    public: {
      appName: 'Portifolio EA',
      appUrl: '',
    },
  },

  // Pre-renderiza a pagina em HTML estatico no build. O visitante recebe
  // markup pronto, sem esperar servidor — e o que torna Lighthouse 100
  // alcancavel de forma consistente.
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/404.html'],
    },
    compressPublicAssets: { gzip: true, brotli: true },
  },

  experimental: {
    // Desligado de proposito. A extracao move o payload para um
    // `_payload.json` separado — util quando ha dados de verdade para
    // transportar, mas aqui todo o conteudo e estatico e ja veio no HTML.
    // O arquivo extra so acrescentava mais uma requisicao no caminho critico.
    payloadExtraction: false,

    // Sem a busca especulativa de payloads ao passar o mouse sobre links:
    // a pagina e unica, entao nao ha rota para pre-carregar.
    defaults: {
      nuxtLink: { prefetch: false },
    },
  },

  features: {
    // Sem transicoes globais de CSS injetadas pelo Nuxt — controlamos a
    // animacao explicitamente em main.css.
    inlineStyles: true,
  },

  vite: {
    plugins: [
      // 'as any': conflito de tipos entre @tailwindcss/vite e o Vite do Nuxt.
      tailwindcss() as any,
    ],
    build: {
      cssMinify: 'lightningcss',
    },
  },
})

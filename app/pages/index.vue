<script setup lang="ts">
import { profile, skills, solutions } from '~/data/profile'

/**
 * Landing page de solucoes.
 *
 * Nao e um portfolio: nao lista empregos nem projetos. A pagina responde
 * "o que voce resolve para mim?" na ordem em que quem contrata pergunta —
 * solucoes, metodo, quem faz, como falar.
 *
 * Todas as secoes sao componentes proprios; esta pagina so os ordena e cuida
 * do SEO. O `useReveal` observa uma vez, a partir do <main>, em vez de cada
 * secao instalar seu proprio IntersectionObserver.
 */
const { root } = useReveal()

const config = useRuntimeConfig()
const siteUrl = config.public.appUrl || 'https://edilsonalmeida.dev'

const description
  = 'Engenheiro Full Stack Sênior e Líder Técnico. Levo software de IA do protótipo à '
    + 'produção: pipelines RAG, APIs que aguentam crescer, interfaces rápidas e entrega contínua.'

useSeoMeta({
  title: `${profile.name} — ${profile.title}`,
  description,
  ogTitle: `${profile.name} — ${profile.title}`,
  ogDescription: description,
  ogType: 'website',
  ogUrl: siteUrl,
  ogLocale: 'pt_BR',
  ogImage: `${siteUrl}/og-image.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: `${profile.name} — ${profile.title}`,
  twitterCard: 'summary_large_image',
  twitterTitle: `${profile.name} — ${profile.title}`,
  twitterDescription: description,
  twitterImage: `${siteUrl}/og-image.png`,
  author: profile.name,
})

/**
 * JSON-LD.
 *
 * Dois nos: a Pessoa (quem e) e o catalogo de Servicos (o que oferece). O
 * segundo e o que permite ao Google entender a pagina como oferta de servico,
 * e nao como curriculo.
 */
const knowsAbout = [...new Set(skills.flatMap(g => g.items))]

const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  'name': profile.name,
  'jobTitle': profile.title,
  'description': description,
  'url': siteUrl,
  'email': `mailto:${profile.contact.email}`,
  'telephone': profile.contact.phone,
  'address': {
    '@type': 'PostalAddress',
    'addressLocality': 'Feira de Santana',
    'addressRegion': 'BA',
    'addressCountry': 'BR',
  },
  'sameAs': [profile.contact.github, profile.contact.linkedin],
  knowsAbout,
}

const servicesLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  'name': 'Soluções de engenharia de software',
  'itemListElement': solutions.map((solution, i) => ({
    '@type': 'ListItem',
    'position': i + 1,
    'item': {
      '@type': 'Service',
      'name': solution.title,
      'description': solution.delivery,
      'provider': { '@type': 'Person', 'name': profile.name },
      'areaServed': 'Remoto',
    },
  })),
}

useHead({
  link: [{ rel: 'canonical', href: siteUrl }],
  script: [
    { type: 'application/ld+json', innerHTML: JSON.stringify(personLd) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(servicesLd) },
  ],
})
</script>

<template>
  <main id="main-content" ref="root">
    <!-- O hero hidrata normalmente: e o que esta na tela no primeiro paint. -->
    <HeroSection />

    <!--
      As demais secoes sao conteudo estatico — nao tem estado nem handler.
      Com `hydrate-on-visible` elas chegam como HTML pronto e so hidratam se
      o visitante rolar ate elas, o que tira o custo de hidratacao do caminho
      critico e derruba o Total Blocking Time no mobile.

      A margem antecipa a hidratacao em 300px, para que a secao ja esteja
      pronta quando entrar de fato na tela.
    -->
    <LazySolutionsSection :hydrate-on-visible="{ rootMargin: '300px' }" />
    <LazyPrinciplesSection :hydrate-on-visible="{ rootMargin: '300px' }" />
    <LazyAboutSection :hydrate-on-visible="{ rootMargin: '300px' }" />
    <LazyContactSection :hydrate-on-visible="{ rootMargin: '300px' }" />
  </main>
</template>

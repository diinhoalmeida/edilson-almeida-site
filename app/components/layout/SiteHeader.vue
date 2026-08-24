<script setup lang="ts">
import { profile } from '~/data/profile'

/**
 * Header fixo e discreto.
 *
 * No mobile mostra apenas a marca e o toggle — a navegacao por secoes vira
 * scroll, que e o gesto natural em tela pequena e evita um menu hamburguer
 * para quatro links. A partir de `md` os links aparecem inline.
 *
 * O fundo so ganha blur depois que a pagina rola; no topo ele e transparente,
 * o que deixa o hero respirar.
 */
const links = [
  { href: '#solucoes', label: 'Soluções' },
  { href: '#metodo', label: 'Como trabalho' },
  { href: '#sobre', label: 'Quem faz' },
  { href: '#contato', label: 'Contato' },
]

const scrolled = ref(false)

/**
 * O listener de scroll dispara muitas vezes por segundo. Ler `scrollY`
 * direto no handler forca layout a cada evento; agendar num rAF garante
 * uma leitura por frame, no momento em que o browser ja ia recalcular.
 */
let ticking = false

function onScroll() {
  if (ticking)
    return

  ticking = true
  requestAnimationFrame(() => {
    scrolled.value = window.scrollY > 24
    ticking = false
  })
}

onMounted(() => {
  scrolled.value = window.scrollY > 24
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header
    class="no-print fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300"
    :class="scrolled
      ? 'border-b border-line bg-surface/80 backdrop-blur-md'
      : 'border-b border-transparent bg-transparent'"
  >
    <AppContainer class="flex h-16 items-center justify-between gap-4 sm:h-18">
      <!-- Sem aria-label sobrescrevendo: o nome acessivel precisa CONTER o
           texto visivel, senao quem navega por voz diz "EA" e o comando nao
           casa. As iniciais ficam no nome acessivel; so o ponto decorativo
           e escondido. -->
      <a
        href="#topo"
        class="font-mono text-sm font-semibold tracking-tight text-content transition-opacity hover:opacity-70"
      >
        {{ profile.initials }}<span class="text-accent" aria-hidden="true">.</span>
        <span class="sr-only">— ir para o topo</span>
      </a>

      <nav aria-label="Seções da página" class="hidden md:block">
        <ul class="flex items-center gap-7 lg:gap-9">
          <li v-for="link in links" :key="link.href">
            <a
              :href="link.href"
              class="text-sm text-content-muted transition-colors duration-200 hover:text-content"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2 sm:gap-3">
        <a
          :href="profile.contact.whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden rounded-full bg-content px-4 py-2 text-sm font-medium text-content-inverted transition-opacity duration-200 hover:opacity-85 sm:inline-flex"
        >
          Falar comigo
        </a>
        <ThemeToggle />
      </div>
    </AppContainer>
  </header>
</template>

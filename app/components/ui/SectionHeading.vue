<script setup lang="ts">
/**
 * Cabecalho de secao — o elemento que da ritmo editorial a pagina.
 *
 * Estrutura: um numero mono pequeno, uma regua fina, o titulo. Repetido
 * identicamente em toda secao, e a repeticao que cria o "sistema".
 */
defineProps<{
  /** Numero de ordem: '01', '02'... Decorativo, escondido de leitores de tela. */
  index: string
  title: string
  /** Id da ancora — o <h2> vira alvo de aria-labelledby na secao pai. */
  headingId: string
  subtitle?: string
}>()
</script>

<template>
  <header class="reveal mb-10 sm:mb-14">
    <div class="flex items-center gap-3 sm:gap-4">
      <span
        class="font-mono text-2xs font-medium tracking-widest text-accent tnum"
        aria-hidden="true"
      >{{ index }}</span>
      <span class="h-px flex-1 bg-line" aria-hidden="true" />
    </div>

    <h2
      :id="headingId"
      class="mt-4 font-display text-3xl font-semibold text-balance sm:mt-5"
    >
      {{ title }}
    </h2>

    <p
      v-if="subtitle"
      class="mt-3 max-w-prose text-base text-content-muted text-pretty sm:mt-4 sm:text-lg"
    >
      {{ subtitle }}
    </p>
  </header>
</template>

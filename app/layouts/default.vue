<script setup lang="ts">
/**
 * Layout base.
 *
 * O link "pular para o conteudo" e o primeiro elemento focavel da pagina —
 * requisito de acessibilidade para quem navega por teclado e nao quer
 * atravessar o header a cada carregamento.
 */
</script>

<template>
  <div class="flex min-h-screen flex-col bg-surface text-content">
    <a
      href="#main-content"
      class="no-print sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-100 focus-visible:rounded-full focus-visible:bg-content focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-medium focus-visible:text-content-inverted"
    >
      Pular para o conteúdo
    </a>

    <SiteHeader />

    <div class="flex-1">
      <slot />
    </div>

    <SiteFooter />
  </div>
</template>

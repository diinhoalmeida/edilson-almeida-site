<script setup lang="ts">
/**
 * Container de largura maxima com gutter responsivo.
 * Todo conteudo da pagina passa por aqui — e o que garante que as margens
 * laterais sejam identicas de ponta a ponta, do mobile ao ultrawide.
 */
withDefaults(defineProps<{
  /** 'page' para secoes largas, 'prose' para texto corrido legivel. */
  width?: 'page' | 'prose'
  as?: string
}>(), {
  width: 'page',
  as: 'div',
})
</script>

<template>
  <component
    :is="as"
    class="mx-auto w-full px-gutter"
    :class="width === 'prose' ? 'max-w-prose' : 'max-w-page'"
  >
    <slot />
  </component>
</template>

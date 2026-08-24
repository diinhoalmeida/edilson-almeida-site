<script setup lang="ts">
/**
 * Alternador de tema.
 *
 * Os DOIS icones sao renderizados no servidor e o CSS decide qual aparece,
 * conforme a classe `.dark` no <html> — que o script de boot ja aplicou antes
 * do primeiro paint. Assim nao ha `ClientOnly`, nao ha divergencia de
 * hidratacao e nao ha piscada: o botao ja nasce correto no HTML estatico.
 */
const { toggle, syncFromDom } = useTheme()

onMounted(syncFromDom)

/**
 * Rotulo neutro de proposito.
 *
 * O servidor nao sabe qual tema o navegador vai aplicar, entao um rotulo do
 * tipo "Ativar tema escuro" estaria errado para metade dos visitantes ate a
 * hidratacao. "Alternar tema" descreve a acao corretamente nos dois estados.
 */
const label = 'Alternar tema claro e escuro'
</script>

<template>
  <button
    type="button"
    class="grid size-10 place-items-center rounded-full border border-line text-content-muted transition-colors duration-200 hover:border-line-strong hover:text-content"
    :aria-label="label"
    :title="label"
    @click="toggle"
  >
    <!-- Lua no tema claro (clique leva ao escuro) -->
    <Icon
      name="lucide:moon"
      class="col-start-1 row-start-1 size-[1.05rem] dark:hidden"
      aria-hidden="true"
    />
    <!-- Sol no tema escuro (clique leva ao claro) -->
    <Icon
      name="lucide:sun"
      class="col-start-1 row-start-1 hidden size-[1.05rem] dark:block"
      aria-hidden="true"
    />
  </button>
</template>

<script setup lang="ts">
import { solutions } from '~/data/profile'

/**
 * O nucleo da pagina: o que Edilson resolve.
 *
 * Cada solucao e um card proprio. A ordem nao e aleatoria — comeca por IA
 * (o diferencial), passa por back-end e front-end (a base), e termina em
 * entrega e lideranca (o que separa senior de pleno).
 */
</script>

<template>
  <section id="solucoes" aria-labelledby="solucoes-title" class="py-section">
    <AppContainer>
      <SectionHeading
        index="01"
        heading-id="solucoes-title"
        title="Como eu resolvo"
        subtitle="Cinco frentes de trabalho. Cada uma nasce de um problema que já vi acontecer em produção — e do que foi preciso fazer para consertar."
      />

      <div>
        <SolutionCard
          v-for="solution in solutions"
          :key="solution.id"
          :solution="solution"
        />
      </div>
    </AppContainer>
  </section>
</template>

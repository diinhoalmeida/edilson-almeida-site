<script setup lang="ts">
import { principles } from '~/data/profile'

/**
 * Como o trabalho acontece.
 *
 * Responde a pergunta que todo contratante faz antes de chamar alguem:
 * "como vai ser trabalhar com essa pessoa?". Grid de 2 colunas em telas
 * medias, empilhado no mobile.
 */
</script>

<template>
  <section
    id="metodo"
    aria-labelledby="metodo-title"
    class="border-t border-line bg-surface-sunken py-section"
  >
    <AppContainer>
      <SectionHeading
        index="02"
        heading-id="metodo-title"
        title="Como eu trabalho"
        subtitle="Quatro compromissos que valem para qualquer projeto que eu assumo."
      />

      <ul class="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
        <li
          v-for="(principle, i) in principles"
          :key="principle.title"
          class="reveal bg-surface p-6 sm:p-8"
          :style="{ '--reveal-delay': `${i * 70}ms` }"
        >
          <h3 class="font-display text-xl font-semibold text-balance">
            {{ principle.title }}
          </h3>
          <p class="mt-3 text-base text-content-muted text-pretty">
            {{ principle.body }}
          </p>
        </li>
      </ul>
    </AppContainer>
  </section>
</template>

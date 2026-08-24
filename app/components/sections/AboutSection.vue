<script setup lang="ts">
import { profile, skills } from '~/data/profile'

/**
 * Quem esta por tras das solucoes + a stack.
 *
 * Vem DEPOIS das solucoes de proposito: o leitor so se interessa por quem eu
 * sou depois de ver que eu resolvo o problema dele. A stack fica aqui, e nao
 * no topo, pela mesma razao — ferramenta e consequencia, nao argumento.
 *
 * Sem barra de proficiencia: "React 85%" nao significa nada para quem le.
 */
</script>

<template>
  <section id="sobre" aria-labelledby="sobre-title" class="py-section">
    <AppContainer>
      <SectionHeading
        index="03"
        heading-id="sobre-title"
        title="Quem faz"
        subtitle="Cinco anos construindo software que precisa funcionar depois que a demo acaba."
      />

      <div class="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <!-- Narrativa -->
        <div class="lg:col-span-6">
          <div class="space-y-5">
            <p
              v-for="(paragraph, i) in profile.about"
              :key="i"
              class="reveal text-lg text-content-muted text-pretty"
              :class="{ 'text-content': i === 0 }"
              :style="{ '--reveal-delay': `${i * 80}ms` }"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>

        <!-- Stack por camada -->
        <div class="lg:col-span-5 lg:col-start-8">
          <div class="space-y-7">
            <div
              v-for="(group, i) in skills"
              :key="group.label"
              class="reveal"
              :style="{ '--reveal-delay': `${i * 70}ms` }"
            >
              <h3 class="font-mono text-2xs tracking-widest text-content-subtle uppercase">
                {{ group.label }}
              </h3>

              <ul class="mt-3 flex flex-wrap gap-x-2 gap-y-2">
                <li
                  v-for="item in group.items"
                  :key="item"
                  class="rounded-md border border-line bg-surface-raised px-2.5 py-1.5 text-sm text-content-muted"
                >
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AppContainer>
  </section>
</template>

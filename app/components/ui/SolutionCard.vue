<script setup lang="ts">
import type { Solution } from '~/data/profile'

/**
 * Card de solucao.
 *
 * A estrutura conta em dois tempos — a DOR que o time sente hoje, depois o
 * QUE EU ENTREGO. Nessa ordem de proposito: quem le precisa se reconhecer no
 * problema antes de se importar com a solucao.
 *
 * A stack aparece por ultimo e discreta. Ela importa para o leitor tecnico,
 * mas nao e o argumento — o argumento e o problema resolvido.
 */
defineProps<{
  solution: Solution
}>()
</script>

<template>
  <article
    :id="solution.id"
    class="reveal border-t border-line py-10 sm:py-12 lg:py-14"
    :aria-labelledby="`solution-${solution.id}`"
  >
    <div class="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <!-- Identificacao: numero, icone, titulo da solucao. -->
      <div class="lg:col-span-4">
        <div class="flex items-center gap-3">
          <span
            class="font-mono text-2xs font-medium tracking-widest text-accent tnum"
            aria-hidden="true"
          >{{ solution.index }}</span>
          <Icon
            :name="solution.icon"
            class="size-4 text-content-subtle"
            aria-hidden="true"
          />
        </div>

        <h3
          :id="`solution-${solution.id}`"
          class="mt-3 font-display text-2xl font-semibold text-balance"
        >
          {{ solution.title }}
        </h3>
      </div>

      <!-- O caso: dor, entrega, entregaveis. -->
      <div class="lg:col-span-7 lg:col-start-6">
        <div class="space-y-5">
          <div>
            <h4 class="font-mono text-2xs tracking-widest text-content-subtle uppercase">
              O que costuma acontecer
            </h4>
            <p class="mt-2 text-base text-content-muted text-pretty">
              {{ solution.pain }}
            </p>
          </div>

          <div>
            <h4 class="font-mono text-2xs tracking-widest text-content-subtle uppercase">
              O que eu entrego
            </h4>
            <p class="mt-2 text-base text-content text-pretty">
              {{ solution.delivery }}
            </p>
          </div>
        </div>

        <!-- Entregaveis concretos: o que existe no fim do trabalho. -->
        <ul class="mt-6 space-y-2.5 border-t border-line pt-5">
          <li
            v-for="outcome in solution.outcomes"
            :key="outcome"
            class="flex gap-3 text-sm text-content-muted text-pretty"
          >
            <Icon
              name="lucide:check"
              class="mt-0.5 size-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span>{{ outcome }}</span>
          </li>
        </ul>

        <ul class="mt-6 flex flex-wrap gap-2" :aria-label="`Tecnologias em ${solution.title}`">
          <li
            v-for="tech in solution.stack"
            :key="tech"
            class="rounded-full border border-line px-2.5 py-1 font-mono text-2xs text-content-subtle"
          >
            {{ tech }}
          </li>
        </ul>
      </div>
    </div>
  </article>
</template>

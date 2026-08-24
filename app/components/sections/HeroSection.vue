<script setup lang="ts">
import { profile, solutions } from '~/data/profile'

/**
 * Hero — o elemento de LCP da pagina.
 *
 * Deliberadamente sem imagem, sem video e sem animacao de entrada no titulo:
 * o maior bloco de texto precisa estar pintado no primeiro frame. O que da
 * personalidade aqui e a tipografia e o grid assimetrico, nao efeito.
 *
 * Mobile-first: uma coluna empilhada; a partir de `lg` o bloco de metadados
 * desce para a lateral direita, criando a assimetria editorial.
 */

/** Indice das solucoes — funciona como sumario navegavel do que vem abaixo. */
const summary = solutions.map(s => ({ id: s.id, index: s.index, title: s.title }))
</script>

<template>
  <section
    id="topo"
    aria-labelledby="hero-title"
    class="relative pt-28 pb-section sm:pt-36 lg:pt-44"
  >
    <AppContainer>
      <!-- Etiqueta de status. Ponto pulsante indica disponibilidade. -->
      <p class="flex items-center gap-2.5 font-mono text-2xs tracking-widest text-content-muted uppercase">
        <span class="relative flex size-1.5" aria-hidden="true">
          <span class="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
          <span class="relative inline-flex size-1.5 rounded-full bg-accent" />
        </span>
        {{ profile.availability }}
      </p>

      <h1
        id="hero-title"
        class="mt-6 max-w-[18ch] font-display text-5xl font-semibold text-balance sm:mt-8"
      >
        {{ profile.headline }}
      </h1>

      <!-- Grid assimetrico: o texto ocupa a coluna larga, os metadados a estreita.
           Em mobile os dois viram uma coluna so, na ordem natural de leitura. -->
      <div class="mt-10 grid gap-10 sm:mt-12 lg:mt-16 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-7">
          <p class="max-w-prose text-lg text-content-muted text-pretty sm:text-xl">
            {{ profile.intro }}
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
            <a
              :href="profile.contact.whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-full bg-content px-5 py-3 text-sm font-medium text-content-inverted transition-opacity duration-200 hover:opacity-85"
            >
              Conversar sobre seu projeto
              <Icon name="lucide:arrow-up-right" class="size-4" aria-hidden="true" />
            </a>
            <a
              href="#solucoes"
              class="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm font-medium text-content transition-colors duration-200 hover:bg-surface-sunken"
            >
              Ver como eu resolvo
              <Icon name="lucide:arrow-down" class="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <!-- Coluna de metadados: cargo, base e foco. -->
        <dl class="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 text-sm sm:grid-cols-3 lg:col-span-4 lg:col-start-9 lg:grid-cols-1 lg:gap-y-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <div>
            <dt class="font-mono text-2xs tracking-widest text-content-subtle uppercase">
              Atuação
            </dt>
            <dd class="mt-1.5 text-content">
              {{ profile.title }}
            </dd>
          </div>
          <div>
            <dt class="font-mono text-2xs tracking-widest text-content-subtle uppercase">
              Base
            </dt>
            <dd class="mt-1.5 text-content">
              {{ profile.location }}
            </dd>
          </div>
          <div class="col-span-2 sm:col-span-1">
            <dt class="font-mono text-2xs tracking-widest text-content-subtle uppercase">
              Foco
            </dt>
            <dd class="mt-1.5 text-content">
              IA aplicada, arquitetura e performance
            </dd>
          </div>
        </dl>
      </div>

      <!-- Sumario das solucoes: diz de cara o que a pagina entrega e leva
           direto ao card correspondente. -->
      <nav class="mt-14 sm:mt-20" aria-label="Resumo das soluções">
        <!-- Duas colunas, nao tres: sao cinco solucoes, e um grid de 3 deixaria
             uma celula vazia no canto. Com 2, a ultima ocupa a linha inteira. -->
        <ul class="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
          <!-- Se o total for impar, o ultimo item ocupa a linha inteira —
               assim nenhuma celula vazia sobra no canto do grid. -->
          <li
            v-for="(item, i) in summary"
            :key="item.id"
            :class="{ 'sm:col-span-2': summary.length % 2 === 1 && i === summary.length - 1 }"
          >
            <a
              :href="`#${item.id}`"
              class="group flex h-full items-baseline gap-3 bg-surface px-5 py-4 transition-colors duration-200 hover:bg-surface-raised"
            >
              <span
                class="font-mono text-2xs font-medium tracking-widest text-accent tnum"
                aria-hidden="true"
              >{{ item.index }}</span>
              <span class="flex-1 text-sm font-medium text-content text-pretty">
                {{ item.title }}
              </span>
              <Icon
                name="lucide:arrow-down-right"
                class="size-3.5 shrink-0 self-center text-content-subtle transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </li>
        </ul>
      </nav>
    </AppContainer>
  </section>
</template>

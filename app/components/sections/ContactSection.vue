<script setup lang="ts">
import { profile } from '~/data/profile'

/**
 * Contato.
 *
 * Sem formulario: um formulario exige backend, validacao, rate limit e
 * anti-spam para entregar exatamente o que um link `mailto:` ja entrega.
 * Canais diretos convertem melhor e nao tem o que quebrar.
 */
const channels = [
  {
    label: 'E-mail',
    value: profile.contact.email,
    href: `mailto:${profile.contact.email}`,
    icon: 'lucide:mail',
  },
  {
    label: 'WhatsApp',
    value: profile.contact.phone,
    href: profile.contact.whatsapp,
    icon: 'lucide:message-circle',
  },
  {
    label: 'LinkedIn',
    value: profile.contact.linkedinHandle,
    href: profile.contact.linkedin,
    icon: 'lucide:linkedin',
  },
  {
    label: 'GitHub',
    value: profile.contact.githubHandle,
    href: profile.contact.github,
    icon: 'lucide:github',
  },
]
</script>

<template>
  <section
    id="contato"
    aria-labelledby="contato-title"
    class="border-t border-line bg-surface-sunken py-section"
  >
    <AppContainer>
      <div class="grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div class="lg:col-span-6">
          <div class="reveal">
            <div class="flex items-center gap-3 sm:gap-4">
              <span
                class="font-mono text-2xs font-medium tracking-widest text-accent tnum"
                aria-hidden="true"
              >04</span>
              <span class="h-px flex-1 bg-line sm:max-w-24" aria-hidden="true" />
            </div>

            <h2
              id="contato-title"
              class="mt-4 max-w-[16ch] font-display text-4xl font-semibold text-balance sm:mt-5"
            >
              Me conte qual é o problema.
            </h2>

            <p class="mt-5 max-w-prose text-lg text-content-muted text-pretty">
              Se algo aí em cima parecer com o que seu time está enfrentando, vale
              uma conversa. Escolha o canal que preferir — a resposta costuma sair
              no mesmo dia.
            </p>
          </div>
        </div>

        <!-- Canais: lista de uma coluna no mobile, duas a partir de `sm`. -->
        <div class="lg:col-span-5 lg:col-start-8">
          <ul class="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-1">
            <li v-for="(channel, i) in channels" :key="channel.label">
              <a
                :href="channel.href"
                :target="channel.href.startsWith('mailto:') ? undefined : '_blank'"
                :rel="channel.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
                class="reveal group flex items-center gap-4 bg-surface px-5 py-4 transition-colors duration-200 hover:bg-surface-raised"
                :style="{ '--reveal-delay': `${i * 60}ms` }"
              >
                <Icon
                  :name="channel.icon"
                  class="size-4 shrink-0 text-content-subtle transition-colors duration-200 group-hover:text-accent"
                  aria-hidden="true"
                />

                <span class="min-w-0 flex-1">
                  <span class="block font-mono text-2xs tracking-widest text-content-subtle uppercase">
                    {{ channel.label }}
                  </span>
                  <span class="mt-0.5 block truncate text-sm text-content">
                    {{ channel.value }}
                  </span>
                </span>

                <Icon
                  name="lucide:arrow-up-right"
                  class="size-4 shrink-0 text-content-subtle transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </AppContainer>
  </section>
</template>

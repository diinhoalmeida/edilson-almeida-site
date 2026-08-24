<script setup lang="ts">
import { profile } from '~/data/profile'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line py-10 sm:py-12">
    <AppContainer class="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p class="font-mono text-sm font-semibold">
          {{ profile.initials }}<span class="text-accent">.</span>
        </p>
        <p class="mt-1.5 text-sm text-content-muted">
          © {{ year }} {{ profile.name }} · {{ profile.location }}
        </p>
      </div>

      <p class="max-w-xs text-xs text-content-subtle text-pretty">
        Construído com Nuxt 4, Vue 3 e Tailwind CSS v4.
        Tipografia self-hosted, zero rastreadores.
      </p>
    </AppContainer>
  </footer>
</template>

import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [vue()],

  resolve: {
    alias: {
      // Resolve o alias ~ que o Nuxt usa (aponta para app/)
      '~': fileURLToPath(new URL('./app', import.meta.url)),
      // Resolve o alias ~~ que o Nuxt usa (aponta para a raiz do projeto)
      '~~': fileURLToPath(new URL('.', import.meta.url)),
    },
  },

  define: {
    // `import.meta.dev` é injetado pelo Nuxt e não existe no Vitest puro.
    // Apontamos para uma flag global para que testes de endpoints dev-only
    // consigam alternar o comportamento.
    'import.meta.dev': 'globalThis.__NUXT_IMPORT_META_DEV__',
  },

  test: {
    // Padrão: node (testes de servidor/lógica pura)
    // Testes de componentes Vue usam: // @vitest-environment happy-dom
    environment: 'node',
    include: ['**/*.test.ts'],
    exclude: ['node_modules', '.nuxt', '.output'],
    // Mock global de funções de macro do Nuxt
    setupFiles: ['./vitest.setup.ts'],
  },
})

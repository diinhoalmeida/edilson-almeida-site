import { vi } from 'vitest'
import * as vue from 'vue'

// `import.meta.dev` é reescrito para esta flag global pelo `define` do vitest.config.ts.
// Default `false` = mesmo valor falsy que `import.meta.dev` tinha antes nos testes.
const globalWithDevFlag = globalThis as { __NUXT_IMPORT_META_DEV__?: boolean }
globalWithDevFlag.__NUXT_IMPORT_META_DEV__ = false

// Funções de macro do Nuxt (compiladas pelo Vite plugin do Nuxt) — não existem no Vitest puro.
vi.stubGlobal('definePageMeta', vi.fn())
vi.stubGlobal('useSeoMeta', vi.fn())
vi.stubGlobal('useHead', vi.fn())

// Composables do Nuxt (auto-imports) — não existem fora do runtime do Nuxt.
vi.stubGlobal('useRoute', vi.fn(() => ({ params: {}, query: {}, path: '/' })))
vi.stubGlobal('useRouter', vi.fn(() => ({ push: vi.fn(), replace: vi.fn() })))
vi.stubGlobal('useRuntimeConfig', vi.fn(() => ({ public: { appName: 'test', appUrl: '' } })))
vi.stubGlobal('navigateTo', vi.fn())

// Pinia auto-imports
vi.stubGlobal('defineStore', (id: string, store: any) => {
  if (typeof store === 'function')
    return store
  return () => store
})
vi.stubGlobal('storeToRefs', (store: any) => store)

// Vue auto-imports
vi.stubGlobal('ref', vue.ref)
vi.stubGlobal('computed', vue.computed)
vi.stubGlobal('reactive', vue.reactive)
vi.stubGlobal('watch', vue.watch)
vi.stubGlobal('onMounted', vue.onMounted)
vi.stubGlobal('onUnmounted', vue.onUnmounted)
vi.stubGlobal('nextTick', vue.nextTick)
vi.stubGlobal('provide', vue.provide)
vi.stubGlobal('inject', vue.inject)

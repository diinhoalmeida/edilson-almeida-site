/**
 * Tema claro/escuro com persistencia e respeito a preferencia do SO.
 *
 * O estado inicial e aplicado por um script inline no <head> (ver nuxt.config),
 * ANTES da hidratacao — e isso que evita o flash de tema errado. Este
 * composable so assume o controle depois que a pagina ja esta na tela.
 */

export type ThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'ea-theme'

export function useTheme() {
  // useState mantem o valor consistente entre servidor e cliente.
  const mode = useState<ThemeMode>('theme', () => 'light')

  /** Sincroniza o estado do Vue com o que o script inline ja aplicou no DOM. */
  function syncFromDom() {
    if (!import.meta.client)
      return
    mode.value = document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  }

  function apply(next: ThemeMode) {
    if (!import.meta.client)
      return

    mode.value = next
    document.documentElement.classList.toggle('dark', next === 'dark')

    // localStorage pode lancar em modo privado ou com cookies bloqueados —
    // o tema nao persistir e aceitavel, quebrar a pagina nao e.
    try {
      localStorage.setItem(STORAGE_KEY, next)
    }
    catch {
      // Ignorado de proposito.
    }
  }

  function toggle() {
    apply(mode.value === 'dark' ? 'light' : 'dark')
  }

  return { mode, toggle, apply, syncFromDom }
}

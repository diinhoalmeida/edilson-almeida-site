/**
 * Revelacao de elementos na entrada do viewport.
 *
 * Usa IntersectionObserver e para de observar cada elemento assim que ele
 * revela — nao ha motivo para seguir observando algo que ja apareceu.
 *
 * As secoes da pagina hidratam de forma preguicosa (`hydrate-on-visible`), o
 * que significa que os elementos `.reveal` delas entram no DOM DEPOIS do
 * onMounted desta pagina. Por isso um MutationObserver acompanha o container
 * e registra o que for chegando; sem ele, tudo abaixo do hero ficaria invisivel.
 *
 * Quem pediu movimento reduzido recebe tudo revelado de saida.
 */
export function useReveal() {
  const root = ref<HTMLElement | null>(null)

  let intersectionObserver: IntersectionObserver | null = null
  let mutationObserver: MutationObserver | null = null

  /** Marca como revelado sem esperar o observer — usado no modo reduzido. */
  function revealNow(el: Element) {
    el.setAttribute('data-revealed', 'true')
  }

  /** Registra elementos ainda nao observados nem revelados. */
  function observeWithin(scope: ParentNode) {
    const targets = scope.querySelectorAll<HTMLElement>('.reveal:not([data-revealed])')

    for (const el of targets) {
      if (intersectionObserver)
        intersectionObserver.observe(el)
      else
        revealNow(el)
    }
  }

  onMounted(() => {
    const container = root.value
    if (!container)
      return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const supported = 'IntersectionObserver' in window

    if (!prefersReduced && supported) {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting)
              continue

            revealNow(entry.target)
            intersectionObserver?.unobserve(entry.target)
          }
        },
        {
          // Dispara um pouco antes de entrar de fato — a animacao termina
          // quando o elemento chega ao centro da atencao do leitor.
          rootMargin: '0px 0px -12% 0px',
          threshold: 0.05,
        },
      )
    }

    observeWithin(container)

    // Acompanha as secoes que hidratam depois.
    if ('MutationObserver' in window) {
      mutationObserver = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          for (const node of mutation.addedNodes) {
            if (node.nodeType !== Node.ELEMENT_NODE)
              continue

            const el = node as HTMLElement
            if (el.classList.contains('reveal') && !el.hasAttribute('data-revealed')) {
              if (intersectionObserver)
                intersectionObserver.observe(el)
              else
                revealNow(el)
            }

            observeWithin(el)
          }
        }
      })

      mutationObserver.observe(container, { childList: true, subtree: true })
    }
  })

  onBeforeUnmount(() => {
    intersectionObserver?.disconnect()
    mutationObserver?.disconnect()
    intersectionObserver = null
    mutationObserver = null
  })

  return { root }
}

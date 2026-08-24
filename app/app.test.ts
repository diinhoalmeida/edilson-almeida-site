import { describe, expect, it } from 'vitest'

describe('fundação do projeto', () => {
  it('deve existir e ser importável', () => {
    // Teste smoke — prova que Vitest está configurado e roda
    expect(true).toBe(true)
  })

  it('deve ter variáveis de ambiente com valores default', () => {
    // Verifica que useRuntimeConfig está stubado corretamente
    const config = useRuntimeConfig()
    expect(config.public.appName).toBe('test')
  })
})

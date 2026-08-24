// server/plugins/validate-env.ts
// Validacao de variaveis de ambiente no boot da aplicacao.
// Se uma chave critica estiver ausente ou fraca, o app recusa subir.
//
// Este portfolio e um site estatico pre-renderizado: nao ha login, sessao nem
// assinatura de token, entao NAO exigimos JWT_SECRET. A guarda permanece de pe
// para quando houver um segredo de verdade (ex.: chave do Resend, se o
// formulario de contato passar a existir) — a lista abaixo e o unico lugar a
// mudar.

interface EnvRule {
  /** Nome da variavel, como aparece no .env — para a mensagem de erro. */
  name: string
  /** Valor resolvido pelo runtimeConfig. */
  value: string | undefined
  /** Comprimento minimo aceitavel. */
  minLength?: number
  /** Se false, a ausencia e apenas um aviso e nao derruba o boot. */
  required: boolean
}

export default defineNitroPlugin(() => {
  const config = useRuntimeConfig()

  const rules: EnvRule[] = [
    // Opcional hoje: so e usado se/quando o envio de e-mail for ativado.
    // Marcado como nao-obrigatorio para nao bloquear o prerender do site.
    {
      name: 'NUXT_RESEND_API_KEY',
      value: config.resendApiKey,
      required: false,
    },
  ]

  const errors: string[] = []

  for (const rule of rules) {
    const missing = !rule.value
    const tooShort = rule.minLength !== undefined
      && !!rule.value
      && rule.value.length < rule.minLength

    if (!missing && !tooShort)
      continue

    if (!rule.required)
      continue

    errors.push(
      tooShort
        ? `${rule.name} muito curto (minimo ${rule.minLength} caracteres)`
        : `${rule.name} ausente`,
    )
  }

  if (errors.length === 0)
    return

  const message = [
    '',
    '  VALIDACAO DE AMBIENTE FALHOU — APP RECUSA SUBIR',
    '',
    ...errors.map(e => `  - ${e}`),
    '',
    '  Corrija as variaveis em .env e reinicie.',
    '',
  ].join('\n')

  // Em desenvolvimento avisamos sem derrubar, para nao travar o fluxo.
  // Em producao, e erro fatal.
  if (import.meta.dev) {
    console.warn(message)
    return
  }

  throw new Error(message)
})

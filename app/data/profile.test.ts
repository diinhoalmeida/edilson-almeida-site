import { describe, expect, it } from 'vitest'
import { principles, profile, skills, solutions } from './profile'

/**
 * Testes de integridade do conteudo.
 *
 * A pagina inteira e alimentada por este arquivo de dados, entao um erro aqui
 * — um id repetido, um contato mal formado, uma solucao sem entregaveis —
 * vira um defeito visivel em producao. Estes testes travam os invariantes que
 * a UI assume como verdadeiros.
 */

describe('solucoes', () => {
  it('tem ids unicos (usados como key de lista e ancora do sumario)', () => {
    const ids = solutions.map(s => s.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('tem indices unicos e em ordem', () => {
    const indices = solutions.map(s => s.index)
    expect(new Set(indices).size).toBe(indices.length)
    expect([...indices].sort()).toEqual(indices)
  })

  it('descreve dor e entrega em toda solucao', () => {
    for (const solution of solutions) {
      expect(solution.pain.length, `${solution.title} sem dor`).toBeGreaterThan(40)
      expect(solution.delivery.length, `${solution.title} sem entrega`).toBeGreaterThan(40)
    }
  })

  it('lista entregaveis concretos e stack em toda solucao', () => {
    for (const solution of solutions) {
      expect(solution.outcomes.length, `${solution.title} sem entregaveis`).toBeGreaterThanOrEqual(3)
      expect(solution.stack.length, `${solution.title} sem stack`).toBeGreaterThan(0)
    }
  })

  it('declara um icone para cada solucao', () => {
    for (const solution of solutions)
      expect(solution.icon, `${solution.title} sem icone`).toMatch(/^lucide:/)
  })
})

describe('metodo', () => {
  it('tem titulos unicos', () => {
    const titles = principles.map(p => p.title)
    expect(new Set(titles).size).toBe(titles.length)
  })

  it('explica cada compromisso', () => {
    for (const principle of principles)
      expect(principle.body.length, `${principle.title} sem corpo`).toBeGreaterThan(40)
  })
})

describe('perfil', () => {
  it('tem contatos validos', () => {
    // Sem quantificadores aninhados que possam se sobrepor: o dominio e
    // separado em rotulos explicitos, o que elimina o backtracking.
    expect(profile.contact.email).toMatch(/^[^@\s]+@[^@\s.]+(?:\.[^@\s.]+)+$/)
    expect(profile.contact.github).toMatch(/^https:\/\/github\.com\//)
    expect(profile.contact.linkedin).toMatch(/^https:\/\/(www\.)?linkedin\.com\//)
    expect(profile.contact.whatsapp).toMatch(/^https:\/\/wa\.me\/\d+$/)
  })

  it('tem headline curto o bastante para o hero', () => {
    expect(profile.headline.length).toBeLessThanOrEqual(60)
  })

  it('tem texto de apresentacao em varios paragrafos', () => {
    expect(profile.about.length).toBeGreaterThanOrEqual(2)
  })
})

describe('stack', () => {
  it('nao repete uma tecnologia entre grupos', () => {
    const todas = skills.flatMap(g => g.items)
    expect(new Set(todas).size).toBe(todas.length)
  })

  it('tem itens em todo grupo', () => {
    for (const group of skills)
      expect(group.items.length, `${group.label} vazio`).toBeGreaterThan(0)
  })
})

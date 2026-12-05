import assert from 'node:assert/strict'
import { readdir } from 'node:fs/promises'
import { describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'
import { createSkillProvider } from '../src/skills-provider.ts'

const root = fileURLToPath(new URL('../skills', import.meta.url))

describe('upstream 0.15.51 DSH skill availability', () => {
  it('discovers both new principles and loads their content through the provider', async () => {
    const provider = createSkillProvider(root)
    const skills = await provider.list()
    for (const name of ['principle-attack-the-premise', 'principle-test-behavior-not-implementation']) {
      const listed = skills.find(skill => skill.name === name)
      assert.equal(listed?.invocation.modelInvocable, true, name)
      const loaded = await provider.get({ name })
      assert.equal(loaded?.name, name)
      assert.equal(loaded?.invocation.modelInvocable, true)
      assert.ok(loaded?.content.includes(name === 'principle-attack-the-premise'
        ? 'Attack the Premise' : 'Test Behavior'))
    }
  })

  it('bundles the 0.15.51 additions with the port invocation policy', async () => {
    const provider = createSkillProvider(root)
    const playbooks = [
      'in-your-own-words', 'sharpen', 'reframe', 'ketchup', 'benchmark-checklist',
      'correct', 'no-prose', 'poteto-help', 'create-formal-verification-skill',
      'maintain-formal-verification-skill',
    ]
    for (const name of playbooks) {
      const skill = await provider.get({ name })
      assert.equal(skill?.name, name)
      assert.equal(skill?.invocation.modelInvocable, false, name)
      assert.equal(skill?.invocation.userInvocable, true, name)
    }
    const explain = await provider.get({ name: 'principle-explain-the-number' })
    assert.equal(explain?.invocation.modelInvocable, true)
    assert.match(explain?.content ?? '', /Explain the Number/)
  })

  it('keeps all principle and common workflow skills available to the model', async () => {
    const provider = createSkillProvider(root)
    const names = (await readdir(root)).filter(name => name.startsWith('principle-'))
    assert.equal(names.length, 24)
    for (const name of [...names, 'how', 'why', 'unslop', 'typescript-best-practices', 'principle-explain-the-number']) {
      const skill = await provider.get({ name })
      assert.equal(skill?.invocation.modelInvocable, true, name)
    }
    assert.equal(await provider.get({ name: 'make-bot-ui' }), undefined)
  })
})

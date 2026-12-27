// The two scripts in web/scripts/, run as `make web` runs them, on a scratch folder.
import { spawnSync } from 'node:child_process'
import { appendFileSync, existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

let folder: string
beforeEach(() => {
  folder = mkdtempSync(join(tmpdir(), 'webapp-kit-'))
})
afterEach(() => rmSync(folder, { recursive: true, force: true }))

function run(script: string, ...args: string[]) {
  const { status, stdout, stderr } = spawnSync('node', [`scripts/${script}`, ...args], {
    encoding: 'utf8',
  })
  return { status, says: stdout + stderr }
}

describe('check-raw-colours', () => {
  const check = (line: string) => {
    writeFileSync(join(folder, 'Part.vue'), line)
    return run('check-raw-colours.mjs', folder).status
  }

  it.each([
    'color: #5d47de',
    'class="bg-red-500"',
    'class="border-t-red-500"',
    'class="ring-offset-red-500/50"',
    'class="bg-[white]"',
    'class="text-white"',
    'class="border-t-black"',
    'class="bg-[#fff]"',
    '<path fill="black" />',
    "{ backgroundColor: 'red' }",
    'background: rgb(0 0 0 / 0.5)',
  ])('refuses %s', (line) => expect(check(line)).toBe(1))

  it.each([
    'class="bg-panel text-error-ink border-t-line"',
    'class="bg-transparent"',
    'class="font-black"',
    'a black-and-white photo, /logo-white.svg',
    '<a href="#add">Add</a>',
    '<RouterLink to="#add">Add</RouterLink>',
    '<a href="/jobs#add">Add</a>',
    'mask: url(#fade)',
    '<path fill="none" stroke="currentColor" />',
  ])('allows %s', (line) => expect(check(line)).toBe(0))
})

describe('tokens', () => {
  it('writes files that its own check accepts, and removes a font that is gone', () => {
    expect(run('tokens.mjs', folder).status).toBe(0)
    expect(run('tokens.mjs', '--check', folder).status).toBe(0)

    const old = join(folder, 'public/fonts/old.woff2')
    writeFileSync(old, '')
    const refused = run('tokens.mjs', '--check', folder)
    expect(refused.status).toBe(1)
    expect(refused.says).toContain('public/fonts/old.woff2 is not in the design system')
    run('tokens.mjs', folder)
    expect(existsSync(old)).toBe(false)
  })

  it.each(['src/styles/tokens.css', 'src/gallery/colourways.ts'])(
    'refuses %s after an edit by hand, or without it',
    (name) => {
      run('tokens.mjs', folder)
      appendFileSync(join(folder, name), '\n')
      expect(run('tokens.mjs', '--check', folder).says).toContain(`${name} is out of date`)
      rmSync(join(folder, name))
      expect(run('tokens.mjs', '--check', folder).says).toContain(`${name} is missing`)
    },
  )
})

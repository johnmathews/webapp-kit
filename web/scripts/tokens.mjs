// Writes what the web app takes from brand/design-system, or checks that it is current:
// src/styles/tokens.css, src/gallery/colourways.ts and public/fonts/. Nobody edits those by hand.
//
//   node scripts/tokens.mjs [folder]           write them
//   node scripts/tokens.mjs --check [folder]   exit 1 when one differs from the design system
//
// The folder is this web folder unless a test names another.
//
// tokens.css comes from scripts/design_preview.py, which needs python3.
import { execFileSync } from 'node:child_process'
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const web = resolve(process.argv.slice(2).find((word) => word !== '--check') ?? here)
const repo = resolve(here, '..')
const system = join(repo, 'brand', 'design-system')
const systemFonts = join(system, 'project', 'fonts')

const fontsIn = (folder) => {
  try {
    return readdirSync(folder).filter((name) => name.endsWith('.woff2'))
  } catch {
    return []
  }
}

/** Writes everything under `out`, which is the web folder or a scratch copy of it. */
function write(out) {
  const css = join(out, 'src', 'styles', 'tokens.css')
  const colourways = join(out, 'src', 'gallery', 'colourways.ts')
  const fonts = join(out, 'public', 'fonts')
  for (const folder of [dirname(css), dirname(colourways), fonts]) {
    mkdirSync(folder, { recursive: true })
  }
  // Vite serves public/fonts/ at /fonts/.
  const generator = join(repo, 'scripts', 'design_preview.py')
  execFileSync('python3', [generator, system, '--tokens-css', css, '--font-base', '/fonts'], {
    stdio: ['ignore', 'ignore', 'inherit'],
  })
  const ways = readFileSync(join(system, 'colourways.json'), 'utf8').trim()
  writeFileSync(
    colourways,
    '// Generated from brand/design-system/colourways.json by `npm run tokens`.\n' +
      `export const COLOURWAYS = ${ways}\n`,
  )
  for (const name of fontsIn(systemFonts)) copyFileSync(join(systemFonts, name), join(fonts, name))
  return [css, colourways, ...fontsIn(systemFonts).map((name) => join(fonts, name))]
}

function check() {
  const scratch = mkdtempSync(join(tmpdir(), 'webapp-kit-tokens-'))
  const problems = []
  try {
    const wanted = write(scratch)
    for (const fresh of wanted) {
      const name = relative(scratch, fresh)
      let current = null
      try {
        current = readFileSync(join(web, name))
      } catch {
        problems.push(`${name} is missing.`)
        continue
      }
      if (!current.equals(readFileSync(fresh))) problems.push(`${name} is out of date.`)
    }
    const names = wanted.map((path) => basename(path))
    for (const name of fontsIn(join(web, 'public', 'fonts'))) {
      if (!names.includes(name)) problems.push(`public/fonts/${name} is not in the design system.`)
    }
  } finally {
    rmSync(scratch, { recursive: true, force: true })
  }
  for (const problem of problems) console.error(`tokens: ${problem}`)
  if (problems.length > 0) {
    console.error('tokens: run `npm run tokens`, and never edit these files by hand.')
    process.exit(1)
  }
  console.log('tokens: the web app matches the design system.')
}

if (process.argv.includes('--check')) check()
else {
  const names = write(web).map((path) => basename(path))
  const fonts = join(web, 'public', 'fonts')
  for (const name of fontsIn(fonts)) if (!names.includes(name)) rmSync(join(fonts, name))
}

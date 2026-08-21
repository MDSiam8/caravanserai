/**
 * check:anchors — two static laws of a HashRouter SPA, greppable in TSX:
 *
 * 1. A raw `href="#something"` is a 404 in disguise: HashRouter owns the
 *    fragment, so any hash href that does not start "#/" navigates to a
 *    route that does not exist. (Confirmed live on two landing CTAs.)
 *    In-page scrolling must use an element ref / scrollIntoView instead.
 *
 * 2. Every element carrying lang="bn" must also carry translate="no".
 *    Chrome's auto-translate otherwise rewrites the very glyphs the learner
 *    is being taught to read.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

export function tsxFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) tsxFiles(full, out)
    else if (name.endsWith('.tsx')) out.push(full)
  }
  return out
}

const lineOf = (text: string, index: number) => text.slice(0, index).split('\n').length

export function anchorProblems(files: { path: string; text: string }[]): string[] {
  const problems: string[] = []

  for (const { path, text } of files) {
    /* raw hash hrefs: href="#x", href='#x', href={"#x"}, href={`#x`} */
    const rawHash = /href=\{?["'`]#(?!\/)[^"'`]*["'`]\}?/g
    for (let m = rawHash.exec(text); m; m = rawHash.exec(text)) {
      problems.push(
        `${path}:${lineOf(text, m.index)}: ${m[0]} — HashRouter owns the fragment, so this navigates to a nonexistent route (404). Use "#/..." for routes, or a ref + scrollIntoView for in-page scroll.`
      )
    }

    /* lang="bn" without translate="no" on the same element */
    const langBn = /lang=["']bn["']/g
    for (let m = langBn.exec(text); m; m = langBn.exec(text)) {
      const open = text.lastIndexOf('<', m.index)
      const close = text.indexOf('>', m.index)
      const tag = open >= 0 && close >= 0 ? text.slice(open, close + 1) : ''
      if (!/translate=["']no["']|translate=\{["'`]no["'`]\}/.test(tag)) {
        problems.push(
          `${path}:${lineOf(text, m.index)}: lang="bn" without translate="no" — auto-translate will rewrite the script the learner is here to read.`
        )
      }
    }
  }

  return problems
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = tsxFiles('src').map((path) => ({ path, text: readFileSync(path, 'utf8') }))
  const problems = anchorProblems(files)
  if (problems.length) {
    console.error(`✗ check:anchors — ${problems.length} problem(s):`)
    for (const m of problems) console.error('  - ' + m)
    process.exit(1)
  }
  console.log(`✦ check:anchors — ${files.length} TSX files: every hash href is a route, every lang="bn" refuses translation.`)
}

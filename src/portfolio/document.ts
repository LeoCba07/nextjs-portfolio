import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { SITE_URL } from '@/lib/constants'
import { renderPortfolio } from './pages.mjs'

export async function portfolioDocument(pathname: string) {
  const template = await readFile(path.join(process.cwd(), 'src/portfolio/index.html'), 'utf8')
  const html = renderPortfolio(template, pathname, SITE_URL)
  if (!html) return new Response(null, { status: 404 })
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
}

import { portfolioDocument } from '@/portfolio/document'
import { pages } from '@/portfolio/pages.mjs'

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return pages.flatMap(page => page.paths.map(url => ({ path: url.slice(1).split('/') })))
}

export async function GET(_request: Request, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params
  return portfolioDocument('/' + path.join('/'))
}

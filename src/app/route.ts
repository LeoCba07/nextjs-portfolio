import { readFile } from 'node:fs/promises'
import path from 'node:path'

// The scene renderer owns its DOM. Serve the complete document without a
// second client framework hydrating it in the middle of the opening sequence.
export const dynamic = 'force-static'

export async function GET() {
  const html = await readFile(path.join(process.cwd(), 'src/portfolio/index.html'), 'utf8')
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  })
}

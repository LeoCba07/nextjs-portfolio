import { portfolioDocument } from '@/portfolio/document'

export const dynamic = 'force-static'

export function GET() {
  return portfolioDocument('/')
}

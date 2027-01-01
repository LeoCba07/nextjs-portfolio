import type { Metadata } from 'next'

// The portfolio routes supply their own metadata. An unknown link has no
// canonical page or project to advertise. Next adds noindex to the 404.
export const metadata: Metadata = {
  title: '404 · Leandro Trabucco',
  openGraph: null,
  twitter: null,
}

export default function NotFound() {
  const messages = [
    {lang: 'en', message: 'Page not found.', link: 'Back to the portfolio'},
    {lang: 'es', message: 'No encontré esa página.', link: 'Volver al portfolio'},
  ]
  return (
    <main className="grid min-h-dvh place-content-center gap-6 bg-[#10192b] px-6 text-[#fff4dd]">
      <h1 className="text-3xl font-bold">404 · Leandro Trabucco</h1>
      {/* These routes serve standalone HTML documents. Use native navigation. */}
      {messages.map(({lang, message, link}) => (
        <p key={lang} lang={lang}>
          {message}{' '}
          <a href={'/' + lang} className="text-[#ffcb68] underline underline-offset-4">{link}</a>
        </p>
      ))}
    </main>
  )
}

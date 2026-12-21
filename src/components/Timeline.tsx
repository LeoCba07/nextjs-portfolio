'use client'
import Image from 'next/image'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useLanguage } from '@/context/LanguageContext'

type Flag = 'ar' | 'us' | 'jp'

interface TimelineItem {
  /** Square logo. Without one, the flag fills the chip instead. */
  logo?: string
  /** Several employers in one card: shown as a 2×2 grid, like an app folder. Takes the place of `logo`. */
  logos?: { src: string; name: string }[]
  /** Logos drawn for white backgrounds get a white chip. */
  logoTheme?: 'light'
  /** Where the job or school was. Shown as a small badge on the logo's corner. */
  flag?: Flag
  period: string
  title: string
  org: string
  orgUrl?: string
  place: string
  summary: string
}

// Renders a summary string with inline [label](url) links as <a> nodes.
// External links open in a new tab; #anchors scroll within the page.
function renderSummary(text: string) {
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g
  const nodes: React.ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }
    nodes.push(
      <a
        key={match.index}
        href={match[2]}
        {...(match[2].startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="text-gold hover:underline underline-offset-2 decoration-gold/50"
      >
        {match[1]}
      </a>
    )
    lastIndex = regex.lastIndex
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }
  return nodes
}

function LogoGrid({ logos }: { logos: { src: string; name: string }[] }) {
  // The 2px gaps let the chip's background show through as a thin cross.
  return (
    <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-[2px] bg-white/20">
      {logos.map((logo) => (
        <div key={logo.name} className="bg-white flex items-center justify-center p-[3px] md:p-1">
          <Image
            src={logo.src}
            alt={`${logo.name} logo`}
            width={40}
            height={40}
            className="w-full h-full object-contain"
          />
        </div>
      ))}
    </div>
  )
}

function LogoChip({ item }: { item: TimelineItem }) {
  const chipBg = item.logoTheme === 'light' ? 'bg-white' : 'bg-white/5'
  const hasLogo = Boolean(item.logo || item.logos?.length)

  return (
    <div className="relative flex-shrink-0 w-16 h-16 md:w-20 md:h-20">
      <div
        className={`w-full h-full rounded-xl ${chipBg} border border-white/20 flex items-center justify-center overflow-hidden`}
      >
        {item.logos?.length ? (
          <LogoGrid logos={item.logos} />
        ) : item.logo ? (
          <Image
            src={item.logo}
            alt={`${item.org} logo`}
            width={80}
            height={80}
            className="w-full h-full object-contain"
          />
        ) : (
          item.flag && (
            <Image
              src={`/icons/flags/${item.flag}.svg`}
              alt=""
              width={40}
              height={28}
              className="w-9 md:w-10 h-auto rounded-sm"
            />
          )
        )}
      </div>
      {hasLogo && item.flag && (
        <Image
          src={`/icons/flags/${item.flag}.svg`}
          alt=""
          aria-hidden="true"
          width={24}
          height={16}
          className="absolute -bottom-2 -right-2 w-5 h-[13px] md:w-6 md:h-4 rounded-[3px] object-cover ring-2 ring-ink"
        />
      )}
    </div>
  )
}

function TimelineCard({ item, index }: { item: TimelineItem; index: number }) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div
      ref={ref}
      className={`bg-white/[0.02] border border-white/10 hover:border-gold/30 rounded-2xl p-6 md:p-8 transition-all duration-1000 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex flex-col md:flex-row md:items-start gap-5 md:gap-6">
        <LogoChip item={item} />

        <div className="flex-1 min-w-0">
          <p className="text-gold text-xs font-mono uppercase tracking-wider mb-2">
            {item.period}
          </p>
          <h3 className="text-lg md:text-xl font-bold text-white mb-1">{item.title}</h3>
          <p className="text-gray-400 text-sm mb-3">
            {item.orgUrl ? (
              <a
                href={item.orgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-gold underline underline-offset-2 decoration-white/20 hover:decoration-gold/50 transition"
              >
                {item.org}
              </a>
            ) : (
              item.org
            )}{' '}
            <span className="text-gray-600">·</span> {item.place}
          </p>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">{renderSummary(item.summary)}</p>
        </div>
      </div>
    </div>
  )
}

/** A section of logo cards in date order: used for Experience and Education. */
export default function TimelineSection({ id }: { id: 'experience' | 'education' }) {
  const { ref, isVisible } = useScrollAnimation()
  const { t } = useLanguage()

  const items = t(`${id}.items`) as unknown as TimelineItem[]

  return (
    <section id={id} className="py-24 px-4 md:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
          }`}
        >
          <span className="inline-flex items-center gap-2 text-gold text-sm mb-2">
            <span>✦</span> {t(`${id}.badge`) as string}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
            {t(`${id}.title`) as string}
          </h2>
        </div>

        <div className="space-y-6">
          {items.map((item, i) => (
            <TimelineCard key={`${item.org}-${item.period}`} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

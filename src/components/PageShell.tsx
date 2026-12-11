import type { ReactNode } from 'react'
import Carousel, { type CarouselSlide } from './Carousel'
import Reveal from './Reveal'

export function PageContainer({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      {children}
    </div>
  )
}

export function FullWidthSlider({
  slides,
  autoplayMs,
  autoplay = true,
}: {
  slides: readonly CarouselSlide[]
  autoplayMs?: number
  autoplay?: boolean
}) {
  return (
    <Reveal variant="load">
      <div className="w-full">
        <Carousel
          slides={slides}
          className="rounded-none shadow-none"
          aspectClassName="h-[50vh] w-full"
          autoplay={autoplay}
          autoplayMs={autoplayMs}
        />
      </div>
    </Reveal>
  )
}

export function PageTitle({
  title,
  description,
  centered = false,
}: {
  title: string
  description?: string
  centered?: boolean
}) {
  return (
    <Reveal variant="load" delay={100}>
      <header
        className={`mb-8 lg:mb-10 ${centered ? 'page-header--center' : 'max-w-3xl'}`}
      >
        <h1 className="page-title">{title}</h1>
        {description && <p className="page-description">{description}</p>}
      </header>
    </Reveal>
  )
}

export function SectionCard({
  title,
  lead,
  children,
  className = '',
  id,
  revealDelay = 0,
}: {
  title?: string
  lead?: string
  children: ReactNode
  className?: string
  id?: string
  revealDelay?: number
}) {
  return (
    <Reveal delay={revealDelay}>
      <section
        id={id}
        className={`scroll-mt-36 border-b border-slate-200 py-8 last:border-b-0 sm:py-10 ${className}`}
      >
        {title && <h2 className="section-title">{title}</h2>}
        {lead && <p className="section-lead">{lead}</p>}
        {children}
      </section>
    </Reveal>
  )
}
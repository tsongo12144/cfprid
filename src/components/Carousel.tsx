import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from 'react'

export type CarouselSlide = {
  id: string
  image: string
  imageAlt: string
  title?: string
  subtitle?: string
  content?: ReactNode
}

type CarouselProps = {
  slides: readonly CarouselSlide[]
  className?: string
  imageClassName?: string
  autoplay?: boolean
  autoplayMs?: number
  loop?: boolean
  showDots?: boolean
  showArrows?: boolean
  pauseOnHover?: boolean
  aspectClassName?: string
}

export default function Carousel({
  slides,
  className = '',
  imageClassName = '',
  autoplay = true,
  autoplayMs = 6000,
  loop = true,
  showDots = true,
  showArrows = true,
  pauseOnHover = true,
  aspectClassName = 'aspect-[21/9] min-h-[240px] sm:min-h-[320px] lg:min-h-[420px]',
}: CarouselProps) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const labelId = useId()
  const touchStartX = useRef<number | null>(null)
  const count = slides.length

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return
      if (loop) {
        setIndex(((next % count) + count) % count)
        return
      }
      setIndex(Math.max(0, Math.min(count - 1, next)))
    },
    [count, loop],
  )

  const goPrev = useCallback(() => goTo(index - 1), [goTo, index])
  const goNext = useCallback(() => goTo(index + 1), [goTo, index])

  useEffect(() => {
    if (!autoplay || paused || count <= 1) return
    const timer = window.setInterval(() => goNext(), autoplayMs)
    return () => window.clearInterval(timer)
  }, [autoplay, autoplayMs, paused, goNext, count])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') goPrev()
      if (event.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goPrev, goNext])

  if (count === 0) return null

  const active = slides[index]

  return (
    <section
      className={`relative overflow-hidden bg-slate-900 ${className}`}
      aria-roledescription="carousel"
      aria-label="Diaporama"
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => pauseOnHover && setPaused(false)}
      onTouchStart={(event) => {
        touchStartX.current = event.changedTouches[0]?.clientX ?? null
      }}
      onTouchEnd={(event) => {
        const start = touchStartX.current
        const end = event.changedTouches[0]?.clientX
        touchStartX.current = null
        if (start == null || end == null) return
        const delta = end - start
        if (Math.abs(delta) < 40) return
        if (delta > 0) goPrev()
        else goNext()
      }}
    >
      <div className={`relative w-full ${aspectClassName}`}>
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              i === index ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
            aria-hidden={i !== index}
          >
            <img
              src={slide.image}
              alt={slide.imageAlt}
              className={`h-full w-full object-cover ${imageClassName}`}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950/85 via-slate-950/45 to-slate-950/20" />
          </div>
        ))}

        <div className="absolute inset-0 flex items-end">
          <div className="w-full p-6 text-white sm:p-8 lg:p-10">
            {active.title && (
              <h2 id={labelId} className="text-2xl font-bold sm:text-3xl lg:text-4xl">
                {active.title}
              </h2>
            )}
            {active.subtitle && (
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-100 sm:text-base">
                {active.subtitle}
              </p>
            )}
            {active.content}
          </div>
        </div>
      </div>

      {showArrows && count > 1 && (
        <>
          <button
            type="button"
            className="absolute top-1/2 left-3 z-10 -translate-y-1/2 rounded-none bg-white/90 p-2 text-slate-900 shadow transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            onClick={goPrev}
            aria-label="Slide précédente"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="absolute top-1/2 right-3 z-10 -translate-y-1/2 rounded-none bg-white/90 p-2 text-slate-900 shadow transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            onClick={goNext}
            aria-label="Slide suivante"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </>
      )}

      {showDots && count > 1 && (
        <div
          className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2 rounded-none bg-slate-950/40 px-3 py-2 backdrop-blur-sm"
          role="tablist"
          aria-label="Choisir une slide"
        >
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Aller à la slide ${i + 1} : ${slide.title ?? slide.imageAlt}`}
              className={`h-2.5 rounded-none transition-all ${
                i === index ? 'w-8 bg-amber-400' : 'w-2.5 bg-white/60 hover:bg-white'
              }`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}

      {count > 1 && (
        <div className="sr-only" aria-live="polite">
          Slide {index + 1} sur {count}
        </div>
      )}
    </section>
  )
}
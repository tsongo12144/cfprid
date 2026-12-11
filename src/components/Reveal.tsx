import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  variant?: 'scroll' | 'load'
}

export default function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'scroll',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const [loaded, setLoaded] = useState(variant === 'scroll')

  useEffect(() => {
    if (variant !== 'load') return
    const timer = window.setTimeout(() => setLoaded(true), 40 + delay)
    return () => window.clearTimeout(timer)
  }, [variant, delay])

  const visible = variant === 'load' ? loaded : inView

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
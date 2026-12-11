import { useEffect, useState, type RefObject } from 'react'

export function useInView<T extends Element>(
  ref: RefObject<T | null>,
  options?: IntersectionObserverInit & { once?: boolean },
) {
  const [inView, setInView] = useState(false)
  const { once = true, ...observerInit } = options ?? {}

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px', ...observerInit },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [ref, once])

  return inView
}
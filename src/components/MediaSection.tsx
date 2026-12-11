import type { ReactNode } from 'react'
import Reveal from './Reveal'

export default function MediaSection({
  image,
  imageAlt,
  imagePosition = 'left',
  imageClassName = 'aspect-4/3 w-full object-cover',
  imageColumnClass = '',
  children,
}: {
  image: string
  imageAlt: string
  imagePosition?: 'left' | 'right'
  imageClassName?: string
  imageColumnClass?: string
  children: ReactNode
}) {
  const imageBlock = (
    <Reveal
      delay={imagePosition === 'left' ? 0 : 120}
      className={imageColumnClass}
    >
      <img src={image} alt={imageAlt} className={imageClassName} loading="lazy" />
    </Reveal>
  )

  const contentBlock = (
    <Reveal delay={imagePosition === 'left' ? 120 : 0}>
      <div className="flex h-full flex-col justify-center">{children}</div>
    </Reveal>
  )

  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
      {imagePosition === 'left' ? (
        <>
          {imageBlock}
          {contentBlock}
        </>
      ) : (
        <>
          {contentBlock}
          {imageBlock}
        </>
      )}
    </div>
  )
}
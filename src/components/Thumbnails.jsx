import { useEffect, useRef } from 'react'

export default function Thumbnails({ images, activeIndex, onSelect }) {
  const activeRef = useRef(null)

  // Keep the selected thumbnail visible while navigating.
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [activeIndex])

  return (
    <ul className="thumbs">
      {images.map((image, i) => (
        <li key={image.id}>
          <button
            type="button"
            ref={i === activeIndex ? activeRef : null}
            className={i === activeIndex ? 'thumb active' : 'thumb'}
            aria-current={i === activeIndex}
            onClick={() => onSelect(i)}
          >
            <img src={image.src} alt={image.title} />
            <span>{image.title}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

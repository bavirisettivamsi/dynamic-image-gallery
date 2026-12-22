import { useEffect, useRef } from 'react'

export default function Lightbox({ image, onClose, onPrevious, onNext }) {
  const closeRef = useRef(null)

  // Focus the close button and stop the page behind from scrolling.
  useEffect(() => {
    closeRef.current.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={image.title} onClick={onClose}>
      <button type="button" ref={closeRef} className="close" onClick={onClose} aria-label="Close preview">
        &times;
      </button>
      {/* stopPropagation: clicks inside the figure must not close the lightbox */}
      <figure onClick={(event) => event.stopPropagation()}>
        <img src={image.src} alt={image.title} />
        <figcaption>{image.title}</figcaption>
        <div className="controls">
          <button type="button" className="chip" onClick={onPrevious}>Previous</button>
          <button type="button" className="chip" onClick={onNext}>Next</button>
        </div>
      </figure>
    </div>
  )
}

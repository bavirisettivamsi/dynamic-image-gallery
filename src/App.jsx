import { useCallback, useEffect, useMemo, useState } from 'react'
import { categories, images } from './data/images.js'
import { useGallery } from './hooks/useGallery.js'
import { useKeyboard } from './hooks/useKeyboard.js'
import CategoryFilter from './components/CategoryFilter.jsx'
import Preview from './components/Preview.jsx'
import Thumbnails from './components/Thumbnails.jsx'
import Lightbox from './components/Lightbox.jsx'

const SLIDE_DELAY = 3000

export default function App() {
  const { category, changeCategory, visible, index, current, select, next, previous } =
    useGallery(images)
  const [isOpen, setIsOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const close = useCallback(() => setIsOpen(false), [])

  // Slideshow: the timer restarts whenever the image changes.
  useEffect(() => {
    if (!playing) return undefined
    const timer = setTimeout(next, SLIDE_DELAY)
    return () => clearTimeout(timer)
  }, [playing, index, next])

  const keyMap = useMemo(
    () => ({ ArrowRight: next, ArrowLeft: previous, Escape: close }),
    [next, previous, close],
  )
  useKeyboard(keyMap)

  return (
    <main className="app">
      <header>
        <h1>Dynamic Image Gallery</h1>
        <CategoryFilter categories={categories} active={category} onChange={changeCategory} />
      </header>

      <Preview
        image={current}
        position={index + 1}
        total={visible.length}
        playing={playing}
        onPrevious={previous}
        onNext={next}
        onTogglePlay={() => setPlaying((p) => !p)}
        onOpen={() => setIsOpen(true)}
      />

      <Thumbnails images={visible} activeIndex={index} onSelect={select} />

      {isOpen && (
        <Lightbox image={current} onClose={close} onPrevious={previous} onNext={next} />
      )}
    </main>
  )
}

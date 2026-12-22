import { useCallback, useMemo, useState } from 'react'

// Custom hook: holds the selected category and image, and handles navigation.
export function useGallery(images) {
  const [category, setCategory] = useState('All')
  const [index, setIndex] = useState(0)

  // Recalculate the visible list only when the images or category change.
  const visible = useMemo(
    () => (category === 'All' ? images : images.filter((img) => img.category === category)),
    [images, category],
  )

  // The modulo operator makes navigation wrap around at both ends.
  const next = useCallback(() => {
    setIndex((i) => (i + 1) % visible.length)
  }, [visible.length])

  const previous = useCallback(() => {
    setIndex((i) => (i - 1 + visible.length) % visible.length)
  }, [visible.length])

  const changeCategory = useCallback((value) => {
    setCategory(value)
    setIndex(0)
  }, [])

  return {
    category,
    changeCategory,
    visible,
    index,
    current: visible[index],
    select: setIndex,
    next,
    previous,
  }
}

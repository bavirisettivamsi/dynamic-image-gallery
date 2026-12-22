import { useEffect } from 'react'

// Custom hook: runs a handler when one of the listed keys is pressed.
export function useKeyboard(keyMap) {
  useEffect(() => {
    const onKeyDown = (event) => {
      const action = keyMap[event.key]
      if (action) {
        event.preventDefault()
        action()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    // Cleanup removes the old listener before a new one is added.
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [keyMap])
}

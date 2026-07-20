import { useEffect } from 'react'

export function useUnsavedPrompt(hasUnsaved) {
  useEffect(() => {
    if (!hasUnsaved) return

    const onBeforeUnload = (e) => {
      e.preventDefault()
      e.returnValue = ''
    }

    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [hasUnsaved])
}

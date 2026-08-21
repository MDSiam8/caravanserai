/**
 * One title voice for every route: 'X - The Caravanserai'.
 *
 * A hyphen, never an em-dash, by the voice law. The hook restores the
 * previous title on unmount so a page that sets no title of its own falls
 * back to the document default instead of wearing a stale one.
 */
import { useEffect } from 'react'

export function useTitle(t: string): void {
  useEffect(() => {
    const prev = document.title
    document.title = `${t} - The Caravanserai`
    return () => {
      document.title = prev
    }
  }, [t])
}

import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Instant jump to top whenever the route/page changes
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
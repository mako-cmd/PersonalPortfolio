import { useEffect, useState } from 'react'

//index.html sets data-theme before the page draws, so there is no white flash
const useTheme = () => {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme ?? 'light'
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  //Follow the system setting until the visitor picks one for themselves
  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (e) => {
      if (!savedTheme()) setTheme(e.matches ? 'dark' : 'light')
    }

    system.addEventListener('change', handleChange)
    return () => system.removeEventListener('change', handleChange)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      //Storage can be blocked, the toggle still works for this visit
    }
  }

  return { theme, toggleTheme }
}

const savedTheme = () => {
  try {
    return localStorage.getItem('theme')
  } catch {
    return null
  }
}

export default useTheme

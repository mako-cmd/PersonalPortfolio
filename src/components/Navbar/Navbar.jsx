import { useEffect, useRef, useState } from 'react'
import classNames from 'classnames'
import { useLocation } from 'react-router-dom'
import Navbar_Logo from './Navbar_Logo'
import Navbar_Item from './Navbar_Item'
import './Navbar.css'

//How far down the page the navbar shrinks to just the globe
const COLLAPSE_AFTER = 300

const Navbar = ({ onContact }) => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const navRef = useRef(null)
  const hovering = useRef(false)

  //Away from the landing page, the section links have to go back to it first
  const { pathname } = useLocation()
  const base = pathname === '/' ? '' : '/'

  const collapsed = scrolled && !open

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > COLLAPSE_AFTER)
      //Scrolling away closes the bar, unless the mouse is resting on it
      if (!hovering.current) setOpen(false)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  //Tapping elsewhere or pressing Escape closes the bar
  useEffect(() => {
    if (!open) return

    const handlePointerDown = (e) => {
      if (!navRef.current.contains(e.target)) setOpen(false)
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  //Touch screens fake hover events on tap, so only react to a real mouse
  const handlePointerEnter = (e) => {
    if (e.pointerType !== 'mouse') return
    hovering.current = true
    setOpen(true)
  }

  const handlePointerLeave = (e) => {
    if (e.pointerType !== 'mouse') return
    hovering.current = false
    setOpen(false)
  }

  //Tabbing onto the navbar opens it, tabbing out closes it
  const handleFocus = (e) => {
    if (e.target.matches(':focus-visible')) setOpen(true)
  }

  const handleBlur = (e) => {
    if (e.relatedTarget && !navRef.current.contains(e.relatedTarget)) {
      setOpen(false)
    }
  }

  //The globe opens the bar when it is collapsed, otherwise it goes home
  const handleLogoClick = () => {
    if (collapsed) {
      setOpen(true)
    } else {
      window.scrollTo({ top: 0 })
    }
  }

  const close = () => setOpen(false)

  return (
    <nav
      ref={navRef}
      aria-label='Main'
      className={classNames('navbar', { scrolled, collapsed })}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <Navbar_Logo
        src='/earth.png'
        label={collapsed ? 'Open menu' : 'Back to top'}
        expanded={!collapsed}
        clickEvent={handleLogoClick}
      />
      <div className='navbar-reveal'>
        <div className='navbar-items' id='navbar-items'>
          <Navbar_Item label='Home' link={base + '#Home'} clickEvent={close} />
          <Navbar_Item
            label='Experience'
            link={base + '#Experience'}
            clickEvent={close}
          />
          <Navbar_Item
            label='Projects'
            link={base + '#Projects'}
            clickEvent={close}
          />
          <Navbar_Item
            label='Contact'
            clickEvent={() => {
              close()
              onContact()
            }}
          />
        </div>
      </div>
    </nav>
  )
}

export default Navbar

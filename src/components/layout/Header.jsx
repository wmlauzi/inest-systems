import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { headerNavigation } from '../../data/navigation.js'
import Button from '../ui/Button.jsx'
import Logo from './Logo.jsx'

function getLinkClass({ isActive }) {
  return `site-nav__link${isActive ? ' is-active' : ''}`
}

function getMobileLinkClass({ isActive }) {
  return `site-nav__mobile-link${isActive ? ' is-active' : ''}`
}

function Header() {
  const { pathname } = useLocation()
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const headerRef = useRef(null)
  const servicesButtonRef = useRef(null)
  const mobileButtonRef = useRef(null)
  const mobileNavRef = useRef(null)
  const shouldFocusMainRef = useRef(false)
  const isServiceRoute =
    pathname === '/services' || pathname.startsWith('/services/')

  useEffect(() => {
    if (
      shouldFocusMainRef.current ||
      headerRef.current?.contains(document.activeElement)
    ) {
      document.getElementById('main-content')?.focus()
      shouldFocusMainRef.current = false
    }
  }, [pathname])

  useEffect(() => {
    if (mobileOpen) {
      mobileNavRef.current?.querySelector('a, button')?.focus()
    }
  }, [mobileOpen])

  useEffect(() => {
    function closeNavigation() {
      shouldFocusMainRef.current =
        headerRef.current?.contains(document.activeElement) ?? false
      setServicesOpen(false)
      setMobileOpen(false)
      setMobileServicesOpen(false)
    }

    window.addEventListener('popstate', closeNavigation)
    return () => window.removeEventListener('popstate', closeNavigation)
  }, [])

  useEffect(() => {
    function handlePointerDown(event) {
      if (!headerRef.current?.contains(event.target)) {
        setServicesOpen(false)
        setMobileOpen(false)
        setMobileServicesOpen(false)
      }
    }

    function handleKeyDown(event) {
      if (event.key !== 'Escape') return

      if (mobileOpen) {
        setMobileOpen(false)
        setMobileServicesOpen(false)
        mobileButtonRef.current?.focus()
      } else if (servicesOpen) {
        setServicesOpen(false)
        servicesButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileOpen, servicesOpen])

  function toggleMobileNavigation() {
    setServicesOpen(false)
    setMobileServicesOpen(false)
    setMobileOpen((open) => !open)
  }

  function closeNavigation() {
    shouldFocusMainRef.current =
      headerRef.current?.contains(document.activeElement) ?? false
    setServicesOpen(false)
    setMobileOpen(false)
    setMobileServicesOpen(false)
  }

  return (
    <header className="site-header" ref={headerRef}>
      <div className="site-header__inner container">
        <Logo
          variant="reversed"
          className="site-header__logo"
          onClick={closeNavigation}
        />

        <nav className="site-header__desktop-nav" aria-label="Primary">
          {headerNavigation.map((item) =>
            item.children ? (
              <div className="site-nav__services" key={item.path}>
                <button
                  ref={servicesButtonRef}
                  className={`site-nav__link site-nav__services-trigger${isServiceRoute ? ' is-active' : ''}`}
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="services-dropdown"
                  aria-current={isServiceRoute ? 'page' : undefined}
                  onClick={() => setServicesOpen((open) => !open)}
                >
                  {item.label}
                  <ChevronDown
                    aria-hidden="true"
                    size={16}
                    className={servicesOpen ? 'is-rotated' : ''}
                  />
                </button>
                <div
                  className="site-nav__dropdown"
                  id="services-dropdown"
                  hidden={!servicesOpen}
                >
                  {item.children.map((service) => (
                    <NavLink
                      className={getLinkClass}
                      key={service.path}
                      to={service.path}
                      end={service.path === '/services'}
                      onClick={closeNavigation}
                    >
                      {service.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                className={getLinkClass}
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={closeNavigation}
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <Button className="site-header__cta" to="/contact">
          Start a Project
        </Button>

        <button
          ref={mobileButtonRef}
          className="site-header__menu-button"
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={toggleMobileNavigation}
        >
          {mobileOpen ? (
            <X aria-hidden="true" size={20} />
          ) : (
            <Menu aria-hidden="true" size={20} />
          )}
        </button>
      </div>

      <div
        className="site-header__mobile-drawer"
        id="mobile-navigation"
        ref={mobileNavRef}
        hidden={!mobileOpen}
      >
        <nav className="site-header__mobile-nav" aria-label="Mobile">
          {headerNavigation.map((item) =>
            item.children ? (
              <div className="site-nav__mobile-services" key={item.path}>
                <button
                  className={`site-nav__mobile-link site-nav__mobile-services-trigger${isServiceRoute ? ' is-active' : ''}`}
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  aria-controls="mobile-services-links"
                  aria-current={isServiceRoute ? 'page' : undefined}
                  onClick={() => setMobileServicesOpen((open) => !open)}
                >
                  {item.label}
                  <ChevronDown
                    aria-hidden="true"
                    size={18}
                    className={mobileServicesOpen ? 'is-rotated' : ''}
                  />
                </button>
                <div
                  className="site-nav__mobile-submenu"
                  id="mobile-services-links"
                  hidden={!mobileServicesOpen}
                >
                  {item.children.map((service) => (
                    <NavLink
                      className={getLinkClass}
                      key={service.path}
                      to={service.path}
                      end={service.path === '/services'}
                      onClick={closeNavigation}
                    >
                      {service.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                className={getMobileLinkClass}
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={closeNavigation}
              >
                {item.label}
              </NavLink>
            ),
          )}
          <Button
            className="site-header__mobile-cta"
            to="/contact"
            onClick={closeNavigation}
          >
            Start a Project
          </Button>
        </nav>
      </div>
    </header>
  )
}

export default Header

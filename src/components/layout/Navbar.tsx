import { forwardRef, useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Logo } from '@/components/shared/Logo'
import { GradientButton } from '@/components/shared/GradientButton'
import { LocationChip } from '@/components/location/LocationChip'
import { navLinks } from '@/app/routes'
import { MobileMenu } from './MobileMenu'

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {}

export const Navbar = forwardRef<HTMLElement, NavbarProps>(function Navbar(
  { className, ...rest },
  ref,
) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <>
      <motion.header
        ref={ref}
        initial={false}
        animate={{
          backgroundColor: scrolled ? 'rgba(5,6,10,0.6)' : 'rgba(5,6,10,0)',
          borderBottomColor: scrolled
            ? 'rgba(255,255,255,0.1)'
            : 'rgba(255,255,255,0)',
          backdropFilter: scrolled ? 'blur(16px)' : 'blur(0px)',
        }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed top-0 inset-x-0 z-40 border-b',
          className,
        )}
        {...(rest as object)}
      >
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <Link to="/" className="rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue">
            <Logo size="sm" withWordmark />
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'relative px-4 py-2 text-sm font-medium transition-colors',
                    'rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue',
                    isActive ? 'text-white' : 'text-muted hover:text-blue',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <motion.span
                      whileHover={{ y: -2 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="inline-block"
                    >
                      {link.label}
                    </motion.span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full bg-erudition-gradient"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LocationChip className="hidden sm:inline-flex" />
            <GradientButton size="sm" className="hidden sm:inline-flex">
              Join Waitlist
            </GradientButton>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden grid place-items-center w-10 h-10 rounded-full text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
    </>
  )
})

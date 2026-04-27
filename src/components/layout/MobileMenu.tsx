import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { navLinks } from '@/app/routes'
import { GradientButton } from '@/components/shared/GradientButton'

export interface MobileMenuProps {
  onClose: () => void
}

export function MobileMenu({ onClose }: MobileMenuProps) {
  // Lock body scroll while menu is open
  useEffect(() => {
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = original
    }
  }, [])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Main menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-30 md:hidden bg-bg/95 backdrop-blur-xl"
    >
      <motion.nav
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
        }}
        className="h-full flex flex-col items-center justify-center gap-6 px-6"
      >
        {navLinks.map((link) => (
          <motion.div
            key={link.to}
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
            }}
          >
            <NavLink
              to={link.to}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'font-display font-bold text-4xl tracking-tight transition-colors',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue rounded',
                  isActive
                    ? 'bg-erudition-gradient bg-clip-text text-transparent'
                    : 'text-white hover:text-blue',
                )
              }
            >
              {link.label}
            </NavLink>
          </motion.div>
        ))}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 24 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
          }}
          className="mt-8"
        >
          <GradientButton size="lg" onClick={onClose}>
            Join Waitlist
          </GradientButton>
        </motion.div>
      </motion.nav>
    </motion.div>
  )
}

import { forwardRef } from 'react'
import { Link } from 'react-router-dom'
import { Github, Twitter, Instagram } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Logo } from '@/components/shared/Logo'
import { navLinks } from '@/app/routes'

export interface FooterProps extends React.HTMLAttributes<HTMLElement> {}

export const Footer = forwardRef<HTMLElement, FooterProps>(function Footer(
  { className, ...rest },
  ref,
) {
  return (
    <footer
      ref={ref}
      className={cn(
        'mt-32 border-t border-white/5 bg-bg/40 backdrop-blur-sm',
        className,
      )}
      {...rest}
    >
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-3">
        <div className="flex flex-col gap-4">
          <Logo size="md" withWordmark />
          <p className="text-sm text-muted max-w-xs leading-relaxed">
            An interactive astronomy companion for tonight, every night.
          </p>
        </div>

        <nav className="flex flex-col gap-3 text-sm" aria-label="Footer">
          <h4 className="font-display font-bold text-white text-base mb-1">
            Explore
          </h4>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-muted hover:text-blue transition-colors w-fit"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => e.preventDefault()}
          aria-label="Waitlist signup"
        >
          <h4 className="font-display font-bold text-white text-base">
            Join the waitlist
          </h4>
          <p className="text-sm text-muted">
            One short email when Erudition opens its doors.
          </p>
          <div className="flex gap-2 mt-1">
            <input
              type="email"
              required
              placeholder="you@stars.dev"
              disabled
              className={cn(
                'flex-1 min-w-0 px-4 py-2 rounded-full',
                'bg-white/5 border border-white/10 text-sm text-white placeholder:text-muted',
                'focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/30',
                'disabled:opacity-50 disabled:cursor-not-allowed',
              )}
            />
            <button
              type="submit"
              disabled
              className={cn(
                'px-4 py-2 rounded-full text-sm font-bold text-white',
                'bg-erudition-gradient shadow-glow-purple',
                'disabled:opacity-50 disabled:cursor-not-allowed',
              )}
            >
              Join
            </button>
          </div>
          <p className="text-xs text-muted/70 mt-1">
            Form coming soon — wired up in a later phase.
          </p>
        </form>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <span>© {new Date().getFullYear()} Erudition</span>
          <div className="flex items-center gap-4">
            <a
              href="#"
              aria-label="GitHub"
              className="hover:text-blue transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="hover:text-blue transition-colors"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="hover:text-blue transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
})

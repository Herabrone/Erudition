import { ParallaxLayer } from '@/components/motion/ParallaxLayer'
import { cn } from '@/lib/cn'

export interface HeroSkySectionProps
  extends React.HTMLAttributes<HTMLElement> {}

export function HeroSkySection({
  className,
  children,
  ...rest
}: HeroSkySectionProps) {
  return (
    <section
      className={cn(
        'relative min-h-screen w-full flex items-center justify-center px-6 overflow-hidden',
        className,
      )}
      {...rest}
    >
      {/* Radial overlay from bottom-left for legibility */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 20% 90%, rgba(5,6,10,0.85) 0%, rgba(5,6,10,0.55) 35%, rgba(5,6,10,0) 70%)',
        }}
      />

      {/* Large blurred nebula bloom */}
      <div
        aria-hidden
        className="absolute -top-32 -right-32 w-[680px] h-[680px] rounded-full blur-[120px] opacity-50 mix-blend-screen pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(138,77,255,0.55) 0%, rgba(217,70,239,0.25) 45%, transparent 75%)',
        }}
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-32 w-[560px] h-[560px] rounded-full blur-[140px] opacity-40 mix-blend-screen pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(43,191,255,0.45) 0%, rgba(138,77,255,0.18) 50%, transparent 75%)',
        }}
      />

      {/* Faint planet silhouette with parallax */}
      <ParallaxLayer
        speed={0.4}
        className="absolute right-[-6%] top-[18%] pointer-events-none"
      >
        <svg
          aria-hidden
          width="320"
          height="320"
          viewBox="0 0 320 320"
          fill="none"
          className="opacity-20"
        >
          <defs>
            <radialGradient id="planet-grad" cx="35%" cy="30%" r="80%">
              <stop offset="0%" stopColor="#8A4DFF" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#2BBFFF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#05060A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="160" cy="160" r="140" fill="url(#planet-grad)" />
          <ellipse
            cx="160"
            cy="160"
            rx="180"
            ry="36"
            stroke="rgba(217,70,239,0.25)"
            strokeWidth="1"
            transform="rotate(-22 160 160)"
          />
        </svg>
      </ParallaxLayer>

      <div className="relative z-10 w-full">{children}</div>
    </section>
  )
}

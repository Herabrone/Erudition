import { Link } from 'react-router-dom'
import { RevealText } from '@/components/motion/RevealText'
import { FadeInOnScroll } from '@/components/motion/FadeInOnScroll'
import { GradientButton } from '@/components/shared/GradientButton'
import { MagneticButton } from '@/components/motion/MagneticButton'
import { LocationChip } from '@/components/location/LocationChip'

export function HeroContent() {
  return (
    <div className="flex flex-col items-center gap-8 max-w-4xl mx-auto text-center">
      <FadeInOnScroll>
        <span className="text-xs md:text-sm font-medium uppercase tracking-[0.3em] bg-erudition-gradient bg-clip-text text-transparent">
          Interactive Astronomy
        </span>
      </FadeInOnScroll>

      <RevealText
        as="h1"
        text="Tonight's sky, explained."
        className="font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-[1.02] tracking-tight bg-erudition-gradient bg-clip-text text-transparent"
      />

      <FadeInOnScroll delay={0.2}>
        <p className="text-base md:text-xl text-muted max-w-2xl leading-relaxed">
          See what's above you, learn what it means, and build a daily habit of
          discovering space.
        </p>
      </FadeInOnScroll>

      <FadeInOnScroll delay={0.35}>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/discover">
            <MagneticButton>
              <GradientButton size="lg">Explore Tonight</GradientButton>
            </MagneticButton>
          </Link>
          <Link to="/play">
            <MagneticButton>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-full px-8 py-4 text-lg font-display font-bold text-white border border-white/20 bg-white/5 hover:bg-white/10 hover:border-blue/40 transition-colors"
              >
                Try Daily Quiz
              </button>
            </MagneticButton>
          </Link>
        </div>
      </FadeInOnScroll>

      <FadeInOnScroll delay={0.5}>
        <div className="flex items-center gap-2 text-xs text-muted">
          <span>Showing sky for</span>
          <LocationChip />
        </div>
      </FadeInOnScroll>
    </div>
  )
}

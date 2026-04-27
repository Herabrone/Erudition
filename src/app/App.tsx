import { Logo } from '@/components/shared/Logo'
import { GradientButton } from '@/components/shared/GradientButton'
import { GlassCard } from '@/components/shared/GlassCard'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { PageShell } from '@/components/layout/PageShell'
import { LenisProvider } from './providers/LenisProvider'
import { MotionConfigProvider } from './providers/MotionConfigProvider'
import { StarFieldBackground } from '@/components/background/StarFieldBackground'
import { RevealText } from '@/components/motion/RevealText'
import { FadeInOnScroll } from '@/components/motion/FadeInOnScroll'
import { ParallaxLayer } from '@/components/motion/ParallaxLayer'
import { MagneticButton } from '@/components/motion/MagneticButton'

export function App() {
  return (
    <MotionConfigProvider>
      <LenisProvider>
        <StarFieldBackground />
        <PageShell>
          {/* Hero */}
          <section className="relative min-h-[90vh] flex items-center justify-center px-6">
            <div className="flex flex-col items-center gap-8 max-w-3xl text-center">
              <Logo size="lg" withWordmark />
              <RevealText
                as="h1"
                text="Tonight, the sky is yours."
                className="font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-[1.02] tracking-tight bg-erudition-gradient bg-clip-text text-transparent"
              />
              <FadeInOnScroll delay={0.2}>
                <p className="text-lg md:text-xl text-muted max-w-xl">
                  An interactive map of what's overhead, where you are, right now.
                </p>
              </FadeInOnScroll>
              <FadeInOnScroll delay={0.4}>
                <MagneticButton>
                  <GradientButton size="lg">Begin</GradientButton>
                </MagneticButton>
              </FadeInOnScroll>
            </div>
          </section>

          {/* Section 2 — parallax cards */}
          <section className="relative py-32 px-6">
            <div className="mx-auto max-w-6xl flex flex-col gap-16">
              <SectionHeading
                eyebrow="What you'll find"
                headline="A living window onto the night."
                subheadline="Daily astronomy moments, curated to where you stand and when you look."
                align="center"
              />
              <div className="grid gap-8 md:grid-cols-3">
                <ParallaxLayer speed={0.85}>
                  <GlassCard glow="blue" className="h-full">
                    <h3 className="font-display text-2xl font-bold mb-2">
                      Tonight's sky
                    </h3>
                    <p className="text-muted">
                      A live, stylized chart of what's above you after sunset.
                    </p>
                  </GlassCard>
                </ParallaxLayer>
                <ParallaxLayer speed={1}>
                  <GlassCard glow="purple" className="h-full">
                    <h3 className="font-display text-2xl font-bold mb-2">
                      Discover
                    </h3>
                    <p className="text-muted">
                      A new astronomy story, every day, in plain language.
                    </p>
                  </GlassCard>
                </ParallaxLayer>
                <ParallaxLayer speed={1.15}>
                  <GlassCard className="h-full">
                    <h3 className="font-display text-2xl font-bold mb-2">
                      Learn
                    </h3>
                    <p className="text-muted">
                      Tiny interactive lessons. Move a slider, watch a moon phase.
                    </p>
                  </GlassCard>
                </ParallaxLayer>
              </div>
            </div>
          </section>

          {/* Section 3 — closer */}
          <section className="relative py-32 px-6">
            <div className="mx-auto max-w-3xl flex flex-col items-center text-center gap-8">
              <SectionHeading
                eyebrow="Phase 1"
                headline="Foundation laid. Sky next."
                subheadline="Smooth scroll, persistent star field, motion primitives — all wired and ready."
                align="center"
              />
              <FadeInOnScroll delay={0.2}>
                <MagneticButton>
                  <GradientButton size="lg">Look up</GradientButton>
                </MagneticButton>
              </FadeInOnScroll>
            </div>
          </section>
        </PageShell>
      </LenisProvider>
    </MotionConfigProvider>
  )
}

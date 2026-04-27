import { RevealText } from '@/components/motion/RevealText'
import { FadeInOnScroll } from '@/components/motion/FadeInOnScroll'
import { LearningPath } from '@/components/learn/LearningPath'

export function LearnPage() {
  return (
    <div className="relative flex flex-col gap-24 pt-32 pb-32 px-6">
      <section className="mx-auto max-w-5xl text-center flex flex-col items-center gap-6">
        <FadeInOnScroll>
          <span className="text-xs font-medium uppercase tracking-[0.3em] bg-erudition-gradient bg-clip-text text-transparent">
            Learn
          </span>
        </FadeInOnScroll>
        <RevealText
          as="h1"
          text="Build your astronomy intuition."
          className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight bg-erudition-gradient bg-clip-text text-transparent"
        />
        <FadeInOnScroll delay={0.2}>
          <p className="text-muted max-w-xl text-lg">
            Three small paths through the sky. Start anywhere.
          </p>
        </FadeInOnScroll>
      </section>

      <section className="mx-auto w-full max-w-6xl">
        <LearningPath />
      </section>
    </div>
  )
}

export default LearnPage

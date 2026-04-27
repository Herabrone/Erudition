import { RevealText } from '@/components/motion/RevealText'
import { FadeInOnScroll } from '@/components/motion/FadeInOnScroll'
import { DailyQuiz } from '@/components/quiz/DailyQuiz'

export function PlayPage() {
  return (
    <div className="relative flex flex-col gap-16 pt-32 pb-32 px-6">
      <section className="mx-auto max-w-3xl text-center flex flex-col items-center gap-6">
        <FadeInOnScroll>
          <span className="text-xs font-medium uppercase tracking-[0.3em] bg-erudition-gradient bg-clip-text text-transparent">
            Play
          </span>
        </FadeInOnScroll>
        <RevealText
          as="h1"
          text="Test your space brain."
          className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight bg-erudition-gradient bg-clip-text text-transparent"
        />
        <FadeInOnScroll delay={0.2}>
          <p className="text-muted max-w-xl text-lg">
            Five questions. Different every day. No accounts, no scoreboards —
            just a small ritual for your brain.
          </p>
        </FadeInOnScroll>
      </section>

      <section className="mx-auto w-full max-w-2xl">
        <DailyQuiz />
      </section>
    </div>
  )
}

export default PlayPage

import { SectionHeading } from '@/components/shared/SectionHeading'
import { FadeInOnScroll } from '@/components/motion/FadeInOnScroll'
import { ApodCard } from './cards/ApodCard'

export function DailyDiscoverySection() {
  return (
    <section className="relative py-24 md:py-32 px-6">
      <div className="mx-auto max-w-5xl flex flex-col gap-12">
        <SectionHeading
          eyebrow="Daily Discovery"
          headline="Today's image of the universe."
          subheadline="A new picture every day, courtesy of NASA's Astronomy Picture of the Day."
        />
        <FadeInOnScroll>
          <ApodCard />
        </FadeInOnScroll>
      </div>
    </section>
  )
}

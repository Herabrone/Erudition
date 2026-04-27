import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { RevealText } from '@/components/motion/RevealText'
import { FadeInOnScroll } from '@/components/motion/FadeInOnScroll'
import { GradientButton } from '@/components/shared/GradientButton'
import { ApodFeature } from '@/components/discover/ApodFeature'
import { PostGrid } from '@/components/discover/PostGrid'

export function DiscoverPage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash.startsWith('#apod')) {
      const target = document.getElementById(hash.slice(1))
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [hash])

  return (
    <div className="relative flex flex-col gap-24 pt-32 pb-32 px-6">
      <section className="mx-auto max-w-5xl text-center flex flex-col items-center gap-6">
        <FadeInOnScroll>
          <span className="text-xs font-medium uppercase tracking-[0.3em] bg-erudition-gradient bg-clip-text text-transparent">
            Discover
          </span>
        </FadeInOnScroll>
        <RevealText
          as="h1"
          text="Discover space, one day at a time."
          className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight bg-erudition-gradient bg-clip-text text-transparent"
        />
        <FadeInOnScroll delay={0.2}>
          <p className="text-muted max-w-xl text-lg">
            Today's image of the universe, plus a small library of articles to
            pull on whatever thread catches your eye.
          </p>
        </FadeInOnScroll>
      </section>

      <section className="mx-auto w-full max-w-6xl">
        <ApodFeature />
      </section>

      <section className="mx-auto w-full max-w-6xl">
        <PostGrid />
      </section>

      <section className="mx-auto max-w-2xl text-center flex flex-col items-center gap-6">
        <h2 className="font-display text-3xl md:text-4xl text-white">
          Curious about something we haven't covered?
        </h2>
        <p className="text-muted">
          Suggest a topic for our upcoming AI Assistant — we're building it to
          answer the questions our articles don't.
        </p>
        <Link to="/about#waitlist">
          <GradientButton size="lg">Suggest a topic</GradientButton>
        </Link>
      </section>
    </div>
  )
}

export default DiscoverPage

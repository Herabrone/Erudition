import { SectionHeading } from '@/components/shared/SectionHeading'
import { FadeInOnScroll } from '@/components/motion/FadeInOnScroll'
import { useSkyWeather } from '@/hooks/useSkyWeather'
import { YourSkyCard } from './cards/YourSkyCard'
import { SkyConditionsCard } from './cards/SkyConditionsCard'
import { WhatToLookForCard } from './cards/WhatToLookForCard'

export function TonightOverview() {
  const { data, loading, error, refetch } = useSkyWeather()

  return (
    <section className="relative py-24 md:py-32 px-6">
      <div className="mx-auto max-w-6xl flex flex-col gap-12">
        <SectionHeading
          eyebrow="Tonight"
          headline="What's overhead, right now."
          subheadline="A quick read on your local sky — conditions, key sights, and where you stand."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <FadeInOnScroll>
            <YourSkyCard
              sunrise={data?.sunrise}
              sunset={data?.sunset}
              loading={loading && !data}
              error={error && !data ? error : null}
              onRetry={refetch}
            />
          </FadeInOnScroll>
          <FadeInOnScroll delay={0.08}>
            <SkyConditionsCard
              cloudCover={data?.cloudCover}
              temperatureC={data?.temperatureC}
              viewingScore={data?.viewingScore}
              viewingLabel={data?.viewingLabel}
              loading={loading && !data}
              error={error && !data ? error : null}
              onRetry={refetch}
            />
          </FadeInOnScroll>
          <FadeInOnScroll delay={0.16}>
            <WhatToLookForCard />
          </FadeInOnScroll>
        </div>
      </div>
    </section>
  )
}

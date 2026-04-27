import { SectionHeading } from '@/components/shared/SectionHeading'

export function DiscoverPage() {
  return (
    <section className="relative pt-32 pb-24 px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Discover"
          headline="A new story every night."
          subheadline="Daily astronomy reads, written for curious humans. Coming soon."
        />
      </div>
    </section>
  )
}

export default DiscoverPage

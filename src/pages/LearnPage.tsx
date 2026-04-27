import { SectionHeading } from '@/components/shared/SectionHeading'

export function LearnPage() {
  return (
    <section className="relative pt-32 pb-24 px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Learn"
          headline="Astronomy, one small idea at a time."
          subheadline="Bite-sized interactive lessons. Lessons coming soon."
        />
      </div>
    </section>
  )
}

export default LearnPage

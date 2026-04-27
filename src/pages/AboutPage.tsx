import { SectionHeading } from '@/components/shared/SectionHeading'

export function AboutPage() {
  return (
    <section className="relative pt-32 pb-24 px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="About"
          headline="Why Erudition exists."
          subheadline="A small corner of the internet that points up at the sky."
        />
      </div>
    </section>
  )
}

export default AboutPage

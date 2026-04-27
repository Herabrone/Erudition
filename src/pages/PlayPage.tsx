import { SectionHeading } from '@/components/shared/SectionHeading'

export function PlayPage() {
  return (
    <section className="relative pt-32 pb-24 px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Play"
          headline="Move a slider, change the sky."
          subheadline="Mini interactive astronomy toys. Coming soon."
        />
      </div>
    </section>
  )
}

export default PlayPage

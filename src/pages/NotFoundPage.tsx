import { Link } from 'react-router-dom'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { GradientButton } from '@/components/shared/GradientButton'

export function NotFoundPage() {
  return (
    <section className="relative pt-40 pb-24 px-6">
      <div className="mx-auto max-w-3xl flex flex-col items-center text-center gap-10">
        <SectionHeading
          eyebrow="404"
          headline="Lost among the stars."
          subheadline="The page you're looking for has drifted off into deep space."
          align="center"
        />
        <Link to="/">
          <GradientButton size="lg">Back to Earth</GradientButton>
        </Link>
      </div>
    </section>
  )
}

export default NotFoundPage

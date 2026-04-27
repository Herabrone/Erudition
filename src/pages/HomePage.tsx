import { LocationGate } from '@/components/location/LocationGate'
import { HeroSkySection } from '@/components/home/HeroSkySection'
import { HeroContent } from '@/components/home/HeroContent'
import { ScrollIndicator } from '@/components/home/ScrollIndicator'
import { TonightOverview } from '@/components/home/TonightOverview'
import { DailyDiscoverySection } from '@/components/home/DailyDiscoverySection'

export function HomePage() {
  return (
    <>
      <LocationGate />
      <HeroSkySection>
        <HeroContent />
      </HeroSkySection>
      <ScrollIndicator />
      <TonightOverview />
      <DailyDiscoverySection />
    </>
  )
}

export default HomePage

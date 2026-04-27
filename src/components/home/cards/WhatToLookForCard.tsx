import { Telescope } from 'lucide-react'
import { OverviewCard } from './OverviewCard'

// TODO: replace with ephemeris in Phase 2
const CURATED_HIGHLIGHTS = [
  {
    primary: 'The Pleiades',
    secondary: 'Look west around 9 PM — a tight cluster of bluish stars.',
  },
  {
    primary: 'Jupiter & its moons',
    secondary: 'Bright in the southeast; binoculars reveal the Galilean moons.',
  },
  {
    primary: 'Orion',
    secondary: 'Climbing the southeast sky after dusk — find the three-star belt.',
  },
  {
    primary: "Mars's rusty glow",
    secondary: 'A steady amber dot — hold a finger up; that distance is millions of km.',
  },
]

function pickDaily<T>(items: T[]): T {
  const day = Math.floor(Date.now() / (1000 * 60 * 60 * 24))
  return items[day % items.length]
}

export function WhatToLookForCard() {
  const pick = pickDaily(CURATED_HIGHLIGHTS)
  return (
    <OverviewCard
      icon={Telescope}
      title="What to look for"
      primary={pick.primary}
      secondary={pick.secondary}
    />
  )
}

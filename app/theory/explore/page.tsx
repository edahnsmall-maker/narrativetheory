import type { Metadata } from 'next'
import { ExploreMap } from '@/components/explore/ExploreMap'

export const metadata: Metadata = {
  title: 'From the ground up — Narrative Theory',
  description:
    'An explorable map of Narrative Theory: from the slice and the cuts we make, through Saran Wrap, narrative, energy states and key narratives, to biases and getting out. 64 ideas in Edahn’s own words.',
}

export default function ExplorePage() {
  return <ExploreMap />
}

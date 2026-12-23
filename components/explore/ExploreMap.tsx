'use client'

import { useEffect } from 'react'
import { MAP_CSS, MAP_HTML } from './map-content'
import { initMap } from './init-map'

/**
 * The explorable map ("From the ground up"): eight steps from the slice to getting out,
 * drawings to play with, and 64 ideas in Edahn's words. The markup is pre-rendered
 * (it reads fine with scripts off); initMap adds the toggles, sliders and card links.
 * Regenerate with: node scripts/port-explore-map.mjs
 */
export function ExploreMap() {
  useEffect(() => initMap(), [])
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: MAP_CSS }} />
      <div className="ntmap" dangerouslySetInnerHTML={{ __html: MAP_HTML }} />
    </>
  )
}

import React from 'react'

// Replay only the colored slices, leaving the readable text in place.
export function replayGlitch(element) {
  for (const animation of element.getAnimations({subtree:true})) {
    if (animation.playState !== 'finished' || !animation.effect.pseudoElement) continue
    animation.currentTime = animation.effect.getTiming().delay
    animation.play()
  }
}

// Keep the original text selectable and hide the two clipped copies from readers.
export default function Glitch({children, as:Tag='h2'}) {
  return <Tag className="glitch" onMouseEnter={e=>replayGlitch(e.currentTarget)}>{children}<span key={children} aria-hidden="true" data-copy={children}/></Tag>
}

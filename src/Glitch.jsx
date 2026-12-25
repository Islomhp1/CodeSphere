import React from 'react'

// Keep the original text selectable and hide the two clipped copies from readers.
export default function Glitch({children, as:Tag='h2'}) {
  return <Tag className="glitch">{children}<span key={children} aria-hidden="true" data-copy={children}/></Tag>
}

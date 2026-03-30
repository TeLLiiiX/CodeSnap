import React from 'react'
import './FloatingXPPops.css'

export function FloatingXPPops({ pops, onRemove }) {
  if (!pops?.length) return null
  return (
    <div className="floating-xp-pops" aria-hidden>
      {pops.map((p, i) => (
        <span
          key={p.id}
          className="floating-xp-pops__pop"
          style={{ '--slot': i }}
          onAnimationEnd={() => onRemove(p.id)}
        >
          +{p.amount} XP
        </span>
      ))}
    </div>
  )
}

"use client"

import type { ReactNode } from 'react'

// Decorative word twist: a small hint appears on hover. Never focusable, never blocks taps.
export function Twist({ children, hint }: { children: ReactNode; hint: string }) {
  return <span className="ee-twist" data-hint={hint} title={hint}>{children}</span>
}

export default Twist

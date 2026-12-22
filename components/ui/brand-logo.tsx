"use client"

import { useCallback, useRef, type MouseEvent } from 'react'

// Header logo. Clicking the dot spins it and does not navigate. Clicking anything else scrolls to top.
export function BrandLogo() {
  const dotRef = useRef<HTMLSpanElement>(null)

  const handleClick = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    const target = event.target as HTMLElement | null
    if (!target || !target.classList.contains('logo-period')) return
    event.preventDefault()
    event.stopPropagation()
    const dot = dotRef.current
    if (!dot) return
    dot.classList.remove('is-spinning')
    // Force a reflow so a quick second click restarts the animation.
    void dot.offsetWidth
    dot.classList.add('is-spinning')
  }, [])

  return <a href="#top" className="logo" aria-label="Sarang Batra, back to top" onClick={handleClick}><img className="logo-square" src={`${import.meta.env.BASE_URL}sarang-logo.svg`} alt="" width={38} height={38}/><span>SARANG BATRA<span ref={dotRef} className="logo-period" aria-hidden="true" onAnimationEnd={() => dotRef.current?.classList.remove('is-spinning')}>.</span></span></a>
}

export default BrandLogo

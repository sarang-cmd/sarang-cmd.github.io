"use client"

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

// Tiny pixel F1 race. Triggered by the Konami code. No dependencies, no images.
const CAR_ROWS = [
  '...........DDD............',
  '........BBBBBBBB..........',
  '....BBBBBBBBBBBBBBBBB.....',
  '.WWBBBBBBBBBBBBBBBBBBBBBWW',
  '.WWTTTBBBBBBBBBBBBBTTTWWW.',
  '.WWTTTBBBBBBBBBBBBBTTTWWW.',
  '...TTT.............TTT....',
]

const LANES = [
  { id: 'coral', body: '#ea735f', wing: '#f3ce37', dur: 4.2, delay: 0 },
  { id: 'blue', body: '#bed8ff', wing: '#f4f0e5', dur: 4.6, delay: 0.15 },
  { id: 'green', body: '#c2deb4', wing: '#f4f0e5', dur: 4.9, delay: 0.3 },
]

type Phase = 'lights' | 'race' | 'finish'

function PixelCar({ body, wing }: { body: string; wing: string }) {
  const rects: ReactNode[] = []
  CAR_ROWS.forEach((row, y) => {
    row.split('').forEach((cell, x) => {
      if (cell === '.') return
      const fill = cell === 'B' ? body : cell === 'W' ? wing : '#191919'
      rects.push(<rect key={x + '-' + y} x={x} y={y} width={1.05} height={1.05} fill={fill} />)
    })
  })
  return <svg className="f1-car" viewBox="0 0 26 7" shapeRendering="crispEdges" aria-hidden="true" focusable="false">{rects}</svg>
}

export function F1Race({ onClose }: { onClose: () => void }) {
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [lit, setLit] = useState(0)
  const [phase, setPhase] = useState<Phase>('lights')
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const shell = document.getElementById('app-shell')
    const shellWasInert = shell?.hasAttribute('inert') ?? false
    if (shell) shell.setAttribute('inert', '')
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }
      if (event.key === 'Tab') {
        const panel = panelRef.current
        if (!panel) return
        const focusable = Array.from(panel.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(element => !element.hasAttribute('disabled'))
        if (focusable.length === 0) {
          event.preventDefault()
          return
        }
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const active = document.activeElement
        if (event.shiftKey && (active === first || !panel.contains(active))) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      if (shell && !shellWasInert) shell.removeAttribute('inert')
      document.body.style.overflow = previousOverflow
      if (previousFocus && document.contains(previousFocus)) previousFocus.focus()
    }
  }, [])

  useEffect(() => {
    if (reduced) return
    setPhase('lights')
    setLit(0)
    const timers = [
      window.setTimeout(() => setLit(1), 350),
      window.setTimeout(() => setLit(2), 850),
      window.setTimeout(() => setLit(3), 1350),
      window.setTimeout(() => setPhase('race'), 1900),
      window.setTimeout(() => setPhase('finish'), 6600),
    ]
    return () => timers.forEach(timer => window.clearTimeout(timer))
  }, [reduced])

  const status = phase === 'finish'
    ? 'P1. Chequered flag. Lights out and away you go.'
    : phase === 'race'
      ? 'Lights out!'
      : lit === 3 ? 'Waiting for the lights...' : 'Formation lap...'

  return <div className="f1-backdrop" onClick={() => onCloseRef.current()}>
    <div ref={panelRef} className="f1-panel" role="dialog" aria-modal="true" aria-label="Pixel F1 race" onClick={event => event.stopPropagation()}>
      <div className="f1-head">
        <span>SARANG GP <span aria-hidden="true">/ 07</span></span>
        <button ref={closeRef} type="button" className="f1-close" onClick={() => onCloseRef.current()} aria-label="Close race">×</button>
      </div>
      {reduced
        ? <div className="f1-stage" data-phase="finish">
            <p className="f1-result" role="status">Lights out. P1. You win.</p>
            <p className="f1-sub">Pixel F1 race, shown without motion.</p>
          </div>
        : <div className="f1-stage" data-phase={phase}>
            <div className="f1-lights" aria-hidden="true">{[0, 1, 2].map(index => <span key={index} className={'f1-light' + (lit > index ? ' is-on' : '')} />)}</div>
            <div className="f1-track" aria-hidden="true">
              <span className="f1-finish" />
              {LANES.map(lane => <div className="f1-lane" key={lane.id}>
                <span className="f1-car-wrap" style={{ '--f1-dur': lane.dur + 's', '--f1-delay': lane.delay + 's' } as CSSProperties}>
                  <PixelCar body={lane.body} wing={lane.wing} />
                </span>
              </div>)}
            </div>
            <p className="f1-result" role="status">{status}</p>
          </div>}
      <div className="f1-foot"><span>ESC or the close button to leave the paddock.</span><span aria-hidden="true">07 / 07</span></div>
    </div>
  </div>
}

export default F1Race

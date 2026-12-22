"use client"

import { useCallback, useEffect, useState } from 'react'
import { F1Race } from '@/components/ui/f1-race'

const KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a']
let greeted = false

function greetConsole() {
  if (greeted) return
  greeted = true
  try {
    const badge = 'font:800 13px ui-monospace,SFMono-Regular,Menlo,monospace;background:#f3ce37;color:#191919;padding:5px 9px;border-radius:6px;'
    const body = 'font:500 12px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace;color:#777166;'
    console.log('%cHey, you found the console.', badge)
    console.log('%cLooking for a shortcut? Try typing a command in the terminal. A few are not on the menu.%c\nOr bring a friend: ↑ ↑ ↓ ↓ ← → ← → B A', body, body)
  } catch {
    // Some browsers restrict console output. Nothing to do.
  }
}

// Quiet extras: a console greeting and the Konami code race. Renders nothing until the race opens.
export function EasterEggs() {
  const [raceOpen, setRaceOpen] = useState(false)
  const closeRace = useCallback(() => setRaceOpen(false), [])

  useEffect(() => {
    greetConsole()
    let progress = 0
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target && target.closest('input, textarea, select, [contenteditable="true"]')) { progress = 0; return }
      const key = event.key.toLowerCase()
      if (key === KONAMI[progress]) {
        progress += 1
        if (progress === KONAMI.length) { progress = 0; setRaceOpen(true) }
      } else {
        progress = key === KONAMI[0] ? 1 : 0
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return raceOpen ? <F1Race onClose={closeRace} /> : null
}

export default EasterEggs

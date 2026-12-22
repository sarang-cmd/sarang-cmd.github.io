import { BookOpen, Brain, Hammer } from 'lucide-react'
import { nowItems } from '@/src/content'

const icons = { study: BookOpen, build: Hammer, learn: Brain } as const

export function NowStrip() {
  return <div className="now-strip" role="group" aria-label="What I am doing now, December 2026">
    <div className="now-label">
      <h3>Now</h3>
      <span>DECEMBER 2026</span>
    </div>
    <div className="now-items">
      {nowItems.map(item => {
        const Icon = icons[item.icon]
        return <div className={`now-item now-item-${item.accent}`} key={item.label}>
          <span className="now-icon" aria-hidden="true"><Icon size={18}/></span>
          <div>
            <h4>{item.label}</h4>
            <p>{item.text}</p>
          </div>
        </div>
      })}
    </div>
  </div>
}

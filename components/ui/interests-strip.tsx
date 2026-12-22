import { interests } from '@/src/content'

export function InterestsStrip() {
  return <div className="interests-strip">
    <h3>Off the keyboard</h3>
    <ul className="interests-list" aria-label="Things I am into">
      {interests.map((interest, index) =>
        <li className={`interest-chip interest-chip-${index % 4}`} key={interest}>{interest}</li>
      )}
    </ul>
  </div>
}

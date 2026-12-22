import { timeline } from '@/src/content'

export function AboutTimeline() {
  return <div className="about-timeline">
    <h3>The short version</h3>
    <ol className="about-list">
      {timeline.map(item =>
        <li className={`about-item about-item-${item.accent}`} key={item.when}>
          <span className="about-dot" aria-hidden="true"/>
          <div>
            <span className="about-when">{item.when}</span>
            <p className="about-what">{item.text}</p>
          </div>
        </li>
      )}
    </ol>
  </div>
}

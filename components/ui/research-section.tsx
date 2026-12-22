import { ArrowUpRight, FileText, Github } from 'lucide-react'
import { research } from '@/src/content'

function linkIcon(kind: string) {
  if (kind === 'pdf') return <FileText size={16} aria-hidden="true"/>
  if (kind === 'github') return <Github size={16} aria-hidden="true"/>
  return <ArrowUpRight size={16} aria-hidden="true"/>
}

export function ResearchSection() {
  return <section className="research-section" id="research" aria-labelledby="research-title">
    <div className="section-head">
      <div>
        <div className="section-kicker"><span>02</span> RESEARCH</div>
        <h2 id="research-title">A paper I published<span>.</span></h2>
      </div>
      <p>An independent, sourced audit of the AI 2027 scenario against the public record.</p>
    </div>
    <article className="research-card">
      <div className="research-main">
        <div className="mini-label">PREPRINT · DECEMBER 2026</div>
        <h3 className="research-title">{research.title}</h3>
        <p className="research-meta">{research.author} · {research.role} · {research.date}</p>
        <p className="research-summary">{research.summary}</p>
        <div className="research-actions">
          {research.links.map(link =>
            <a key={link.label} className={`button ${link.primary ? 'button-dark' : 'button-outline'}`} href={link.href} target="_blank" rel="noopener noreferrer">
              {linkIcon(link.icon)}{link.label}<span className="sr-only"> (opens in new tab)</span>
            </a>
          )}
        </div>
        <p className="research-disclosure">{research.disclosure}</p>
      </div>
      <div className="research-score">
        <span className="research-score-label">Overall score</span>
        <strong className="research-score-value">{research.score}<span>/{research.scoreMax}</span></strong>
        <span className="research-score-note">
          {research.scoreNote.map(note => <span key={note.label}>{note.label}: {note.value}</span>)}
        </span>
      </div>
    </article>
  </section>
}

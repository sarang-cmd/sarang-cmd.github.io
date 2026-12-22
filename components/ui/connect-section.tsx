import { ArrowUpRight, Link as LinkIcon, Mail } from 'lucide-react'
import { socials, type SocialIconName } from '@/src/content'

function SocialIcon({ name }: { name: SocialIconName }) {
  if (name === 'github') return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="26" height="26"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.6.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.562 21.8 24 17.302 24 12c0-6.627-5.373-12-12-12z"/></svg>
  if (name === 'linkedin') return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="26" height="26"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.064 2.064 0 1 1 0-4.128 2.064 2.064 0 0 1 0 4.128zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/></svg>
  if (name === 'instagram') return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="26" height="26"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
  if (name === 'x') return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>
  if (name === 'reddit') return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="26" height="26"><path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/></svg>
  if (name === 'linktree') return <LinkIcon aria-hidden="true" size={26}/>
  return <Mail aria-hidden="true" size={26}/>
}

export function ConnectSection() {
  return <section className="connect-section" id="connect" aria-labelledby="connect-title">
    <div className="section-head">
      <div>
        <div className="section-kicker"><span>04</span> FIND ME ELSEWHERE</div>
        <h2 id="connect-title">Connect with me<span>.</span></h2>
      </div>
      <p>The fastest places to find me online, or send a note.</p>
    </div>
    <ul className="connect-grid">
      {socials.map(social =>
        <li key={social.name} className={`connect-item connect-item-${social.icon}`}>
          <a
            className={`connect-card connect-card-${social.accent}`}
            href={social.href}
            aria-label={social.external ? `${social.name}: ${social.detail} (opens in new tab)` : `${social.name}: ${social.detail}`}
            {...(social.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <span className="connect-top">
              <span className="connect-icon" aria-hidden="true"><SocialIcon name={social.icon}/></span>
              {social.external && <ArrowUpRight className="connect-arrow" size={20} aria-hidden="true"/>}
            </span>
            <span className="connect-name" aria-hidden="true">{social.name}</span>
            <span className="connect-detail" aria-hidden="true">{social.detail}</span>
          </a>
        </li>
      )}
    </ul>
  </section>
}

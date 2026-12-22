import React, { useCallback, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowUpRight, Code2, Github, Menu, MessageCircle, X } from 'lucide-react'
import { injectSpeedInsights } from '@vercel/speed-insights'
import { inject } from '@vercel/analytics'
import BrutalistDeckLoader from '@/components/ui/brutalist-deck-loader'
import HalftoneWordmarkFooter from '@/components/ui/halftone-wordmark-footer'
import { ProfileTerminal } from '@/components/ui/profile-terminal'
import { TechStack } from '@/components/ui/tech-stack'
import { BrandLogo } from '@/components/ui/brand-logo'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { EasterEggs } from '@/components/ui/easter-eggs'
import { Twist } from '@/components/ui/twists'
import { AboutTimeline } from '@/components/ui/about-timeline'
import { NowStrip } from '@/components/ui/now-strip'
import { InterestsStrip } from '@/components/ui/interests-strip'
import { ResearchSection } from '@/components/ui/research-section'
import { ProjectsSection } from '@/components/ui/projects-section'
import { ConnectSection } from '@/components/ui/connect-section'
import { initTheme } from '@/src/theme'
import '@fontsource-variable/manrope'
import './index.css'
import './theme.css'
import './sections.css'
import './easter-eggs.css'

if (__VERCEL_BUILD__) {
  injectSpeedInsights()
  inject()
}
initTheme()

const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Research', href: '#research' },
      { label: 'Projects', href: '#projects' },
      { label: 'Toolkit', href: '#tech-stack' },
      { label: 'GitHub', href: 'https://github.com/sarang-cmd' },
      { label: 'Ask me anything', href: 'https://github.com/sarang-cmd/sarang-cmd/issues' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'LinkedIn', href: 'https://linkedin.com/in/sarang-batra' },
      { label: 'Instagram', href: 'https://instagram.com/sarangde.v' },
      { label: 'X', href: 'https://x.com/sarangcmd' },
      { label: 'Reddit', href: 'https://www.reddit.com/user/sar_razor/' },
      { label: 'Linktree', href: 'https://linktr.ee/sarangbatra' },
      { label: 'Email', href: 'mailto:sarang.cmd@gmail.com' },
    ],
  },
]

const INTRO_KEY = 'sarang-intro-seen'

function App() {
  const [loading, setLoading] = useState(() => {
    try {
      return window.sessionStorage.getItem(INTRO_KEY) !== '1'
    } catch {
      return true
    }
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const done = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      // Storage can be blocked. The intro still closes for this visit.
    }
    setLoading(false)
  }, [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])
  return <>
    {loading && <BrutalistDeckLoader onComplete={done} />}
    <div id="app-shell" inert={loading}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="header" id="top">
        <div className="shell header-inner">
          <BrandLogo />
          <nav className="header-nav" aria-label="Main navigation">
            <a className="header-link" href="#about">About</a>
            <a className="header-link" href="#research">Research</a>
            <a className="header-link" href="#projects">Projects</a>
            <a className="header-link" href="#connect">Connect</a>
            <ThemeToggle />
            <a className="header-contact" href="mailto:sarang.cmd@gmail.com">Say hello <ArrowUpRight size={15} aria-hidden="true" /></a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen(open => !open)}
            >
              {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </nav>
        </div>
        <div className="shell">
          <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#research" onClick={closeMenu}>Research</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#connect" onClick={closeMenu}>Connect</a>
            <a href="mailto:sarang.cmd@gmail.com" onClick={closeMenu}>Say hello</a>
          </nav>
        </div>
      </header>
      <main id="main" className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-square" /> PERSONAL SITE / IN PROGRESS <span className="eyebrow-number">00</span></div>
            <h1 id="hero-title">Hi, I’m<br /><span className="name-underline">Sarang.</span></h1>
            <p className="hero-description">IB DP Year 1 student in <Twist hint="home base">Dresden</Twist>. I build AI tools, study deep learning and stay <Twist hint="rockets, orbits, space visuals">curious about aerospace</Twist>.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="https://github.com/sarang-cmd"><Github size={18} aria-hidden="true" /> Explore my GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
              <a className="button button-outline" href="#connect">Let’s connect <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="hero-right">
            <div className="construction-card">
              <div className="construction-top"><span>PLEASE EXCUSE THE MESS</span><span aria-hidden="true">✳</span></div>
              <div className="construction-inner">
                <div className="construction-small">THIS SITE IS</div>
                <div className="stripe-wrap"><div className="stripe-label">UNDER<br />CONSTRUCTION<span>.</span></div></div>
                <p>Always being rebuilt. New projects land here as they ship. Have a look around in the meantime.</p>
              </div>
              <div className="construction-bottom"><span>STATUS: BUILDING</span><span>SB / 001</span></div>
            </div>
          </div>
        </section>

        <section className="terminal-section" id="about" aria-labelledby="terminal-title">
          <div className="section-head">
            <div>
              <div className="section-kicker"><span>01</span> A LITTLE ABOUT ME</div>
              <h2 id="terminal-title">A quick introduction<span>.</span></h2>
            </div>
            <p>A staged terminal, the short timeline and what I am into right now.</p>
          </div>
          <div className="about-grid">
            <ProfileTerminal enabled={!loading} />
            <AboutTimeline />
          </div>
          <NowStrip />
          <InterestsStrip />
        </section>

        <ResearchSection />
        <ProjectsSection />
        <ConnectSection />

        <div className="bottom-row">
          <section className="fun-fact" aria-labelledby="fact-title">
            <div className="fact-icon"><Code2 size={25} aria-hidden="true" /></div>
            <div className="fact-copy">
              <div className="mini-label">A LITTLE FUN FACT</div>
              <h2 id="fact-title">I started coding when I was <strong>7 years old.</strong></h2>
              <p className="fact-detail">Today, I’m learning deep learning fundamentals and building tools that help students study and focus.</p>
            </div>
            <span className="fact-number" aria-hidden="true">07<span>.</span></span>
          </section>
          <TechStack />
          <section className="ask" aria-labelledby="ask-title">
            <div>
              <div className="mini-label">HAVE A QUESTION?</div>
              <h2 id="ask-title">Ask me anything.</h2>
              <p>Projects, ideas or something else. My GitHub issues are open.</p>
            </div>
            <a href="https://github.com/sarang-cmd/sarang-cmd/issues" className="button button-dark"><MessageCircle size={18} aria-hidden="true" /> Ask a question <ArrowUpRight size={16} aria-hidden="true" /></a>
          </section>
        </div>
      </main>
      <HalftoneWordmarkFooter
        wordmark="sarang"
        label="SARANG BATRA"
        meta="PERSONAL SITE / 2026"
        columns={columns}
        preset="paper"
        palette={{ background: '#171717', ink: '#f4f0e5', warm: '#f3ce37' }}
        dotGap={6}
        crop={0}
        grain={.2}
        monoFamily="Manrope Variable, sans-serif"
        fontFamily="Manrope Variable, sans-serif"
        height="auto"
      />
    </div>
    <EasterEggs />
  </>
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)

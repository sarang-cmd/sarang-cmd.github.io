import { ArrowUpRight, Lock } from 'lucide-react'
import { projects } from '@/src/content'

export function ProjectsSection() {
  return <section className="projects-section" id="projects" aria-labelledby="projects-title">
    <div className="section-head">
      <div>
        <div className="section-kicker"><span>03</span> SELECTED PROJECTS</div>
        <h2 id="projects-title">Stuff I’m building<span>.</span></h2>
      </div>
      <p>Tools, sites and experiments I have shipped. Every card links to a live project or its source code unless marked WIP.</p>
    </div>
    <div className="project-grid">
      {projects.map(project => {
        const statusClass = project.status.toLowerCase().replace(/\s+/g, '-')
        const body = <>
          <div className="project-top">
            <span>{project.number} / {project.category}</span>
            {project.url ? <ArrowUpRight size={21} aria-hidden="true"/> : <Lock size={19} aria-hidden="true"/>}
          </div>
          <div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
          <div className="project-foot">
            <span className="project-year">{project.year}</span>
            <span className={`project-status project-status-${statusClass}`}>{project.status}</span>
            {project.url
              ? <span className="project-link">VIEW PROJECT <span aria-hidden="true">↗</span><span className="sr-only"> (opens in new tab)</span></span>
              : <span className="project-link">IN PROGRESS</span>}
          </div>
        </>
        return project.url
          ? <a className="project-card" href={project.url} key={project.title} target="_blank" rel="noopener noreferrer">{body}</a>
          : <article className="project-card project-card-wip" key={project.title} aria-label={`${project.title}: work in progress, no public link yet`}>{body}</article>
      })}
    </div>
  </section>
}

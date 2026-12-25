import { ExternalLink, Github, Info } from 'lucide-react'
import { projects } from '../../data/portfolioConfig'
import SectionHeader from '../ui/SectionHeader'
import ProjectVisual from '../ui/ProjectVisual'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-800/70 bg-[#0d1424]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="projects-heading"
            eyebrow="Featured Projects"
            title="Selected projects"
            description="Practical mobile applications developed with Flutter, Dart, and REST APIs. Professional work is listed separately in the Experience section."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          {projects.map((project, idx) => {
            const hasGithub = Boolean(project.githubUrl)
            const hasFrontendGithub = Boolean(project.frontendGithubUrl)
            const hasLive = Boolean(project.liveUrl)
            const hasAnyLink = hasGithub || hasFrontendGithub || hasLive

            return (
              <Reveal key={project.id} delay={idx * 0.06}>
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#0f172a] transition-colors duration-200 hover:border-slate-700">
                  <ProjectVisual
                    screenshotUrl={project.screenshotUrl}
                    screenshotAlt={project.screenshotAlt}
                    placeholderLabel={project.screenshotPlaceholderLabel}
                    subtext={project.screenshotSubtext}
                    fit={project.screenshotFit}
                    variant={project.visualVariant}
                  />

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-slate-700 bg-slate-800/70 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-300">
                        {project.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-semibold leading-snug text-slate-100">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                      {project.description}
                    </p>

                    <ul
                      className="mt-5 flex flex-wrap gap-1.5"
                      aria-label={`${project.title} technologies`}
                    >
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      {hasAnyLink && (
                        <div className="flex flex-wrap gap-2.5">
                          {hasFrontendGithub && (
                            <Button
                              as="a"
                              href={project.frontendGithubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              variant="secondary"
                              size="sm"
                            >
                              <Github className="h-3.5 w-3.5" aria-hidden="true" />
                              {project.frontendGithubLabel || 'Frontend Source Code'}
                            </Button>
                          )}

                          {hasGithub && (
                            <Button
                              as="a"
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              variant="secondary"
                              size="sm"
                            >
                              <Github className="h-3.5 w-3.5" aria-hidden="true" />
                              {project.githubLabel || 'GitHub Repo'}
                            </Button>
                          )}

                          {hasLive && (
                            <Button
                              as="a"
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              variant="primary"
                              size="sm"
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              {project.liveLabel || 'Live Demo'}
                            </Button>
                          )}
                        </div>
                      )}

                      {project.statusNote && (
                        <p className={`${hasAnyLink ? 'mt-3' : ''} flex items-start gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3.5 py-2.5 text-xs leading-relaxed text-slate-400`}>
                          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                          <span>{project.statusNote}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

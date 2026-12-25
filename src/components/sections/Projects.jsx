import { ExternalLink, Github, Info, ShieldAlert } from 'lucide-react'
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
            title="Selected work and application experience"
            description="Practical mobile applications built with Flutter and Dart, alongside professional application development experience."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => {
            const isExperienceCard = project.type === 'experience'
            const hasGithub = Boolean(project.githubUrl)
            const hasLive = Boolean(project.liveUrl)

            return (
              <Reveal key={project.id} delay={idx * 0.06}>
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-xl border bg-[#0f172a] transition-colors duration-200 ${
                    isExperienceCard
                      ? 'border-slate-700/80 hover:border-blue-500/40'
                      : 'border-slate-800/90 hover:border-slate-700'
                  }`}
                >
                  <ProjectVisual
                    screenshotUrl={project.screenshotUrl}
                    screenshotAlt={project.screenshotAlt}
                    placeholderLabel={project.screenshotPlaceholderLabel}
                    variant={project.visualVariant}
                  />

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                          isExperienceCard
                            ? 'border border-blue-500/30 bg-blue-500/10 text-blue-300'
                            : 'border border-slate-700 bg-slate-800/70 text-slate-300'
                        }`}
                      >
                        {project.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold leading-snug text-slate-100">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>

                    <ul
                      className="mt-4 flex flex-wrap gap-1.5"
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
                      {isExperienceCard ? (
                        <div className="flex items-start gap-2.5 rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-xs leading-relaxed text-slate-400">
                          <ShieldAlert
                            className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                            aria-hidden="true"
                          />
                          <p>{project.confidentialNote}</p>
                        </div>
                      ) : (
                        <>
                          <div className="flex flex-wrap gap-2.5">
                            {hasGithub ? (
                              <Button
                                as="a"
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="secondary"
                                size="sm"
                                className="flex-1"
                              >
                                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                                GitHub Repo
                              </Button>
                            ) : (
                              <Button
                                type="button"
                                variant="disabled"
                                size="sm"
                                disabled
                                title="Repository link is not currently published"
                                className="flex-1"
                              >
                                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                                Repo Unavailable
                              </Button>
                            )}

                            {hasLive ? (
                              <Button
                                as="a"
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="primary"
                                size="sm"
                                className="flex-1"
                              >
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                Live Demo
                              </Button>
                            ) : (
                              <Button
                                type="button"
                                variant="disabled"
                                size="sm"
                                disabled
                                title="Live demo link is not currently published"
                                className="flex-1"
                              >
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                Demo Unavailable
                              </Button>
                            )}
                          </div>

                          {project.note && (
                            <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-500">
                              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{project.note}</span>
                            </p>
                          )}
                        </>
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

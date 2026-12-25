import { Briefcase, Calendar, MapPin, Layers } from 'lucide-react'
import { experiences } from '../../data/portfolioConfig'
import SectionHeader from '../ui/SectionHeader'
import Reveal from '../ui/Reveal'

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-slate-800/70 bg-[#0b1120] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="experience-heading"
            eyebrow="Professional Experience"
            title="Industry experience"
          />
        </Reveal>

        <div className="mt-12 space-y-6">
          {experiences.map((item) => (
            <Reveal key={item.id}>
              <article className="relative rounded-xl border border-slate-800 bg-[#0f172a] p-6 sm:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-50">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-base font-medium text-blue-400">
                        {item.company}
                      </p>
                      <p className="mt-2 inline-flex items-center gap-2 rounded-md border border-slate-700/80 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-300">
                        <Layers className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                        Project: {item.project}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs text-slate-400 sm:items-end">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 ${
                        item.durationIsPlaceholder
                          ? 'border border-dashed border-slate-700 bg-slate-900/60 font-mono text-slate-400'
                          : 'text-slate-300'
                      }`}
                    >
                      <Calendar className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                      {item.duration}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 ${
                        item.locationIsPlaceholder
                          ? 'border border-dashed border-slate-700 bg-slate-900/60 font-mono text-slate-400'
                          : 'text-slate-400'
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {item.summary}
                </p>

                <div className="mt-6 border-t border-slate-800/80 pt-5">
                  <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-400">
                    Responsibilities
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-400">
                    {item.responsibilities.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400/70"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  {item.confidentialNote && (
                    <p className="mt-4 text-xs leading-relaxed text-slate-500">
                      {item.confidentialNote}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

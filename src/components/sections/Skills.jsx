import {
  Smartphone,
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Cloud,
} from 'lucide-react'
import { skillCategories } from '../../data/portfolioConfig'
import SectionHeader from '../ui/SectionHeader'
import Reveal from '../ui/Reveal'

const iconMap = {
  Smartphone,
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Cloud,
}

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-800/70 bg-[#0b1120] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="skills-heading"
            eyebrow="Technical Skills"
            title="Tools and technologies I work with"
            description="Organised by category to reflect hands-on project work alongside foundational exposure — without arbitrary percentages."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon] ?? Code2
            const isWide = Boolean(category.wide)

            return (
              <Reveal
                key={category.id}
                delay={idx * 0.04}
                className={isWide ? 'sm:col-span-2 lg:col-span-3' : ''}
              >
                <article
                  className={`flex h-full rounded-xl border bg-[#0f172a]/85 p-6 transition-colors duration-200 hover:border-slate-700 ${
                    isWide
                      ? 'flex-col gap-4 border-dashed border-slate-700/90 md:flex-row md:items-center md:justify-between'
                      : 'flex-col border-slate-800/90'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-semibold text-slate-100">
                        {category.title}
                      </h3>
                    </div>

                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
                      {category.description}
                    </p>
                  </div>

                  <ul
                    className={`flex flex-wrap gap-2 ${isWide ? 'md:shrink-0 md:justify-end' : 'mt-5'}`}
                    aria-label={`${category.title} technologies`}
                  >
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-slate-700/80 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

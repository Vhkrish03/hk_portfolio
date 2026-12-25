import { Smartphone, Code2, Layout, Server, Database, Wrench } from 'lucide-react'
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
            description="Grouped by area rather than arbitrary percentages — reflecting practical hands-on experience and ongoing learning."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon] ?? Code2
            return (
              <Reveal key={category.id} delay={idx * 0.04}>
                <article className="flex h-full flex-col rounded-xl border border-slate-800/90 bg-[#0f172a]/85 p-6 transition-colors duration-200 hover:border-slate-700">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-slate-100">
                      {category.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {category.description}
                  </p>

                  <ul
                    className="mt-5 flex flex-wrap gap-2"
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

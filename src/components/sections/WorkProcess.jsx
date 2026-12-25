import {
  MessageSquare,
  ClipboardList,
  Code2,
  Bug,
  Rocket,
} from 'lucide-react'
import { workProcess } from '../../data/portfolioConfig'
import SectionHeader from '../ui/SectionHeader'
import Reveal from '../ui/Reveal'

const iconMap = {
  MessageSquare,
  ClipboardList,
  Code2,
  Bug,
  Rocket,
}

export default function WorkProcess() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-slate-800/70 bg-[#0b1120] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="process-heading"
            eyebrow="Work Process"
            title="A clear, structured workflow"
            description="Keeping communication simple and progress transparent from initial requirements through delivery."
          />
        </Reveal>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {workProcess.map((item, idx) => {
            const Icon = iconMap[item.icon] ?? Code2
            return (
              <Reveal key={item.step} delay={idx * 0.05}>
                <li className="flex h-full flex-col rounded-xl border border-slate-800/90 bg-[#0f172a]/85 p-5 transition-colors hover:border-slate-700">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-blue-400">
                      {item.step}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-slate-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-semibold leading-snug text-slate-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </li>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

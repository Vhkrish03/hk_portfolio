import { GraduationCap, Smartphone, Layers, Sparkles, Target } from 'lucide-react'
import { aboutHighlights, profile } from '../../data/portfolioConfig'
import SectionHeader from '../ui/SectionHeader'
import Reveal from '../ui/Reveal'

const iconMap = {
  GraduationCap,
  Smartphone,
  Layers,
  Sparkles,
}

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-800/70 bg-[#0d1424]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="about-heading"
            eyebrow="About Me"
            title="Focused on building practical, reliable software."
            description="A Computer Engineering graduate growing through hands-on mobile, web, and backend integration projects."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative bio */}
          <Reveal className="lg:col-span-7">
            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              {profile.introduction.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-slate-800 bg-[#0f172a] p-5 sm:p-6">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 text-blue-400">
                  <Target className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
                    Career Objective
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
                    {profile.careerObjective}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Highlight cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {aboutHighlights.map((item, idx) => {
              const Icon = iconMap[item.icon] ?? Layers
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="flex h-full items-start gap-4 rounded-xl border border-slate-800/90 bg-[#0f172a]/80 p-5 transition-colors hover:border-slate-700">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-blue-400">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-100">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

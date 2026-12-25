import {
  Smartphone,
  Globe,
  Plug,
  LayoutDashboard,
  Wrench,
  Database,
} from 'lucide-react'
import { services } from '../../data/portfolioConfig'
import SectionHeader from '../ui/SectionHeader'
import Reveal from '../ui/Reveal'

const iconMap = {
  Smartphone,
  Globe,
  Plug,
  LayoutDashboard,
  Wrench,
  Database,
}

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-slate-800/70 bg-[#0d1424]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="services-heading"
            eyebrow="Services"
            title="How I can help with your project"
            description="Straightforward development support for small businesses, startups, and individuals looking for practical mobile or web solutions."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon] ?? Globe
            return (
              <Reveal key={service.id} delay={idx * 0.04}>
                <article className="flex h-full flex-col rounded-xl border border-slate-800/90 bg-[#0f172a]/85 p-6 transition-colors duration-200 hover:border-blue-500/35">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold leading-snug text-slate-100">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {service.description}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

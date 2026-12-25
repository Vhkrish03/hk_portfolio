import { Github, Linkedin, MapPin } from 'lucide-react'
import { contactConfig, navLinks, profile } from '../../data/portfolioConfig'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800/90 bg-[#080d19]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#home"
              className="text-lg font-semibold tracking-tight text-slate-100 hover:text-white"
            >
              {profile.name}
            </a>
            <p className="mt-1 text-sm text-slate-400">{profile.title}</p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-blue-400/80" aria-hidden="true" />
              {profile.shortLocation}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-slate-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {contactConfig.githubUrl ? (
              <a
                href={contactConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span
                title="GitHub URL not configured yet — update src/data/portfolioConfig.js"
                aria-label="GitHub link placeholder (not yet configured)"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-dashed border-slate-700 bg-slate-900/40 px-3 text-xs text-slate-500"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </span>
            )}

            {contactConfig.linkedinUrl ? (
              <a
                href={contactConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span
                title="LinkedIn URL not configured yet — update src/data/portfolioConfig.js"
                aria-label="LinkedIn link placeholder (not yet configured)"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-dashed border-slate-700 bg-slate-900/40 px-3 text-xs text-slate-500"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </span>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {profile.name}. All rights reserved.
          </p>
          <p>Built with React, Tailwind CSS, and Lucide Icons.</p>
        </div>
      </div>
    </footer>
  )
}


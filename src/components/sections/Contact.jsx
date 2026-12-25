import { useState } from 'react'
import {
  Mail,
  Linkedin,
  Github,
  MapPin,
  Send,
  Info,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react'
import { contactConfig, profile } from '../../data/portfolioConfig'
import SectionHeader from '../ui/SectionHeader'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export default function Contact() {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'success' | 'mailto' | 'error'
  const [statusMessage, setStatusMessage] = useState('')

  const hasFormEndpoint = Boolean(contactConfig.formEndpoint)

  const validate = () => {
    const nextErrors = {}
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please enter a subject.'
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a short message (at least 10 characters).'
    }
    return nextErrors
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(formData.subject.trim())
    const body = encodeURIComponent(
      `Hi ${profile.name},\n\n${formData.message.trim()}\n\nFrom: ${formData.name.trim()} (${formData.email.trim()})`
    )
    return `mailto:${contactConfig.email}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus('idle')
      return
    }

    if (hasFormEndpoint) {
      setStatus('submitting')
      setStatusMessage('')
      try {
        const response = await fetch(contactConfig.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(formData),
        })

        if (!response.ok) {
          throw new Error('Submission failed')
        }

        setStatus('success')
        setStatusMessage('Thank you! Your message has been sent.')
        setFormData(initialForm)
      } catch {
        setStatus('error')
        setStatusMessage(
          'Could not send your message right now. Please try emailing directly instead.'
        )
      }
      return
    }

    // Demonstration mode: open mailto fallback transparently
    setStatus('mailto')
    setStatusMessage(
      contactConfig.emailIsPlaceholder
        ? 'Demo form validated! Once you replace the placeholder email in src/data/portfolioConfig.js (or configure formEndpoint), submissions will route directly to your inbox.'
        : 'Opening your default email app with your message pre-filled.'
    )
    window.location.href = buildMailtoUrl()
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#0d1424]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="contact-heading"
            eyebrow="Contact"
            title="Have a Project in Mind?"
            description="Let's discuss how I can help turn your idea into a practical software solution."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Direct contact links */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-6 rounded-xl border border-slate-800 bg-[#0f172a] p-6 sm:p-7">
              <div className="space-y-5">
                <h3 className="text-base font-semibold text-slate-100">
                  Contact Details
                </h3>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-blue-400">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      Email
                    </p>
                    <a
                      href={`mailto:${contactConfig.email}`}
                      className="mt-0.5 block break-all text-sm font-medium text-slate-200 transition-colors hover:text-blue-400"
                    >
                      {contactConfig.email}
                    </a>
                    {contactConfig.emailIsPlaceholder && (
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        Placeholder — replace in portfolioConfig.js
                      </p>
                    )}
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-blue-400">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      LinkedIn
                    </p>
                    {contactConfig.linkedinUrl ? (
                      <a
                        href={contactConfig.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1 break-all text-sm font-medium text-slate-200 transition-colors hover:text-blue-400"
                      >
                        <span>{contactConfig.linkedinLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="mt-0.5 break-all text-sm text-slate-400">
                        {contactConfig.linkedinLabel}
                      </p>
                    )}
                  </div>
                </div>

                {/* GitHub */}
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-blue-400">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      GitHub
                    </p>
                    {contactConfig.githubUrl ? (
                      <a
                        href={contactConfig.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1 break-all text-sm font-medium text-slate-200 transition-colors hover:text-blue-400"
                      >
                        <span>{contactConfig.githubLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="mt-0.5 break-all text-sm text-slate-400">
                        {contactConfig.githubLabel}
                      </p>
                    )}
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-blue-400">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-200">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-4 text-xs leading-relaxed text-slate-400">
                Available for small freelance builds, Flutter UI/API tasks, responsive websites, and collaborative entry-level opportunities.
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-slate-800 bg-[#0f172a] p-6 sm:p-7"
            >
              {!hasFormEndpoint && (
                <div className="mb-6 flex items-start gap-2.5 rounded-lg border border-blue-500/25 bg-blue-500/[0.06] p-3.5 text-xs leading-relaxed text-blue-200/90">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <p>
                    <strong>Demo mode (mailto fallback):</strong> No backend form service is configured yet. Submitting this form validates your inputs and opens your email client with a pre-filled draft. To enable direct submissions, set{' '}
                    <code className="rounded bg-slate-900 px-1 py-0.5 text-blue-300">
                      formEndpoint
                    </code>{' '}
                    in <code className="text-blue-300">src/data/portfolioConfig.js</code>.
                  </p>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Project inquiry / Collaboration"
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share a brief overview of what you would like to build..."
                  className="mt-2 w-full resize-y rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  type="submit"
                  size="lg"
                  disabled={status === 'submitting'}
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {status === 'submitting'
                    ? 'Sending...'
                    : hasFormEndpoint
                      ? 'Send Message'
                      : 'Prepare Email Draft'}
                </Button>

                {!hasFormEndpoint && (
                  <span className="text-xs text-slate-500">
                    Opens your default email client
                  </span>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-2.5 rounded-lg border p-3.5 text-xs leading-relaxed ${
                    status === 'error'
                      ? 'border-rose-500/30 bg-rose-500/10 text-rose-200'
                      : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                  }`}
                >
                  {status === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <p>{statusMessage}</p>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

import { ImageIcon, ShoppingBag, GraduationCap } from 'lucide-react'

/**
 * Renders a project screenshot/illustration when provided, or a clean,
 * honest dark-surface visual when no verified screenshot is attached yet.
 */
export default function ProjectVisual({
  screenshotUrl,
  screenshotAlt,
  placeholderLabel,
  subtext,
  fit = 'cover',
  variant,
}) {
  if (screenshotUrl) {
    const isContain = fit === 'contain'
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden rounded-t-xl border-b border-slate-800 ${
          isContain ? 'bg-white p-6' : 'bg-slate-950'
        }`}
      >
        <img
          src={screenshotUrl}
          alt={screenshotAlt}
          loading="lazy"
          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.02] ${
            isContain ? 'object-contain' : 'object-cover object-top'
          }`}
        />
      </div>
    )
  }

  const Icon = variant === 'college-erp' ? GraduationCap : ShoppingBag

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-t-xl border-b border-slate-800 bg-[#0d1526] p-6 text-center">
      <div
        className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-70"
        aria-hidden="true"
      />
      <div className="relative flex items-center gap-3 rounded-xl border border-slate-700/80 bg-slate-900/90 px-4 py-3 text-blue-400">
        <Icon className="h-5 w-5" aria-hidden="true" />
        <ImageIcon className="h-4 w-4 text-slate-500" aria-hidden="true" />
      </div>
      <p className="relative mt-4 font-mono text-xs font-medium text-slate-200">
        {placeholderLabel}
      </p>
      {subtext && (
        <p className="relative mt-1 max-w-xs text-xs text-slate-500">
          {subtext}
        </p>
      )}
    </div>
  )
}

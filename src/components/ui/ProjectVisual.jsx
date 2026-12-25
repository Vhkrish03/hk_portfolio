import { ImageIcon, Lock, ShoppingBag, GraduationCap } from 'lucide-react'

/**
 * Renders either the configured project screenshot image (when provided)
 * or a clean, honest placeholder clearly stating no screenshot is attached yet
 * (or that the entry is confidential professional work).
 */
export default function ProjectVisual({
  screenshotUrl,
  screenshotAlt,
  placeholderLabel,
  variant,
}) {
  if (screenshotUrl) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl border-b border-slate-800 bg-slate-950">
        <img
          src={screenshotUrl}
          alt={screenshotAlt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    )
  }

  if (variant === 'arox') {
    return (
      <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-t-xl border-b border-slate-800 bg-[#0d1526] p-6 text-center">
        <div
          className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-60"
          aria-hidden="true"
        />
        <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/90 text-slate-300">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="relative mt-4 font-mono text-xs font-medium uppercase tracking-wider text-slate-300">
          {placeholderLabel}
        </p>
        <p className="relative mt-1.5 max-w-xs text-xs leading-relaxed text-slate-500">
          Screenshots and source code are restricted under employer confidentiality.
        </p>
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
      <p className="relative mt-4 font-mono text-xs font-medium text-slate-300">
        {placeholderLabel}
      </p>
      <p className="relative mt-1 max-w-xs text-xs text-slate-500">
        Replace with actual app screenshot in{' '}
        <code className="text-slate-400">portfolioConfig.js</code>
      </p>
    </div>
  )
}


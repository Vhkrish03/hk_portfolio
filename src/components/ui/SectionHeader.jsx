export default function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
}) {
  const alignClasses =
    align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'

  return (
    <div className={alignClasses}>
      {eyebrow && (
        <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  )
}

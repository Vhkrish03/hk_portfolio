const variantClasses = {
  primary:
    'bg-blue-600 text-white hover:bg-blue-500 active:bg-blue-700 border border-blue-500/60 shadow-sm shadow-blue-950/50',
  secondary:
    'bg-slate-900 text-slate-100 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600',
  ghost:
    'bg-transparent text-slate-300 hover:text-white hover:bg-slate-800/60 border border-transparent',
  disabled:
    'bg-slate-900/60 text-slate-500 border border-slate-800 cursor-not-allowed',
}

const sizeClasses = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-sm sm:text-base',
}

export default function Button({
  as = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1120] whitespace-nowrap'

  const classes = `${base} ${variantClasses[variant] ?? variantClasses.primary} ${sizeClasses[size] ?? sizeClasses.md} ${className}`

  if (as === 'a') {
    return (
      <a className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}


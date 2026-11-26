/**
 * Clean Nebius-inspired Section Heading
 * Centered or left-aligned with pill eyebrow badge.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left'
  return (
    <div className={`flex flex-col ${alignment} max-w-5xl ${align === 'center' ? 'mx-auto' : ''} ${className}`}>
      {/* {eyebrow && (
        <span className={`chip-brand mb-3 inline-flex ${align === 'center' ? 'self-center' : 'self-start'}`}>
          {eyebrow}
        </span>
      )} */}
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-emerald-200/80 via-emerald-100/80 to-transparent text-emerald-600 mb-3  ${align === 'center' ? 'self-center' : 'self-start'
            }`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="section-heading text-balance text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-slate-800 leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="section-sub mt-3.5 text-base md:text-lg text-slate-600 leading-relaxed font-normal">
          {subtitle}
        </p>
      )}
    </div>
  )
}

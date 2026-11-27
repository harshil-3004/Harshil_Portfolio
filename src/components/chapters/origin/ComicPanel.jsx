export default function ComicPanel({
  children,
  kicker,
  note,
  variant = 'dark',
  tilt = '',
  halftone = false,
  className = '',
}) {
  const variantStyles = {
    dark: 'bg-[#111113]/95 text-[var(--color-white)] border-white/20 shadow-[6px_6px_0px_rgba(230,57,70,0.45)]',
    light:
      'bg-[#f3efe6] text-[#111111] border-[#111111] shadow-[6px_6px_0px_#e63946]',
    indigo:
      'bg-[#111b2e]/95 text-[#f3efe6] border-[#3b5998]/50 shadow-[6px_6px_0px_rgba(255,255,255,0.16)]',
    accent:
      'bg-[#180d10]/95 text-white border-[#e63946]/70 shadow-[6px_6px_0px_rgba(255,255,255,0.2)]',
  };

  return (
    <article
      data-origin-panel
      className={`relative overflow-hidden border p-6 md:p-8 transition-transform duration-500 ease-out hover:-translate-y-1 ${
        variantStyles[variant] || variantStyles.dark
      } ${tilt} ${className}`}
    >
      {halftone && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full ${
            variant === 'light' ? 'halftone-dots-light' : 'halftone-dots'
          }`}
        />
      )}

      {kicker && (
        <div className="relative z-10 mb-5 flex items-center justify-between gap-2 border-b border-current/15 pb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-75">
            {kicker}
          </span>
          {note && (
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e63946]">
              {note}
            </span>
          )}
        </div>
      )}

      <div className="relative z-10">{children}</div>
    </article>
  );
}

export default function SectionHeading({
  number,
  title,
  kicker,
  subtitle,
  theme = 'starboy',
  align = 'left',
}) {
  const isCentered = align === 'center';

  const themeMap = {
    spiderverse: {
      badge: 'border-[#e63946]/50 text-[#e63946] bg-[#e63946]/10',
      number: 'text-[#e63946]',
      titleClass: 'font-display font-bold tracking-tight text-[var(--color-white)]',
      divider: 'from-[#e63946]/60 via-white/15 to-transparent',
    },
    starboy: {
      badge: 'border-[#dc143c]/40 text-[#dc143c] bg-[#dc143c]/10',
      number: 'text-[#dc143c]',
      titleClass: 'font-display font-bold tracking-tight chrome-gradient',
      divider: 'from-[#dc143c]/50 via-white/15 to-transparent',
    },
    lana: {
      badge: 'border-[#c9a26a]/45 text-[#c9a26a] bg-[#c9a26a]/10',
      number: 'text-[#c9a26a]',
      titleClass: 'font-editorial italic font-medium tracking-normal text-[#f4ede2]',
      divider: 'from-[#c9a26a]/60 via-[#c9a26a]/15 to-transparent',
    },
    bugatti: {
      badge: 'border-white/20 text-[#d4d4d4] bg-white/5',
      number: 'text-[#dc143c]',
      titleClass: 'font-display font-bold uppercase tracking-[0.04em] text-[var(--color-white)]',
      divider: 'from-white/35 via-[#dc143c]/35 to-transparent',
    },
  };

  const styles = themeMap[theme] || themeMap.starboy;

  return (
    <header className={`mb-14 md:mb-20 ${isCentered ? 'text-center mx-auto max-w-3xl' : ''}`}>
      <div
        className={`mb-5 flex flex-wrap items-center gap-3 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span
          className={`inline-flex items-center gap-2 border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.22em] ${styles.badge}`}
        >
          <span className={styles.number}>CH.{number}</span>
          {kicker && <span className="text-neutral-400">// {kicker}</span>}
        </span>
      </div>

      <h2
        className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.95] ${styles.titleClass}`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-base md:text-lg leading-relaxed ${
            theme === 'lana'
              ? 'font-editorial italic text-xl md:text-2xl text-[#d8cab8]'
              : 'text-neutral-400'
          } ${isCentered ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </p>
      )}

      <div className={`mt-7 h-px w-full bg-gradient-to-r ${styles.divider}`} />
    </header>
  );
}

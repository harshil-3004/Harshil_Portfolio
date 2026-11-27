export default function EditorialCard({ entry, className = '' }) {
  const toneStyles = {
    'warm-dark':
      'bg-[#1c1714]/95 text-[#f4ede2] border-[#c9a26a]/25',
    obsidian:
      'bg-[#100e0e]/95 text-[#f4ede2] border-[#dc143c]/30',
    ivory:
      'bg-[#f4ede2] text-[#241c15] border-[#8b7355]/35',
    titanium:
      'bg-[#181716]/95 text-[#ece6dc] border-[#c0c0c0]/25',
  };

  const isLight = entry.tone === 'ivory';

  return (
    <article
      data-archive-card
      className={`film-grain relative flex flex-col justify-between overflow-hidden border p-7 md:p-9 transition-transform duration-500 hover:-translate-y-1 ${
        toneStyles[entry.tone] || toneStyles['warm-dark']
      } ${className}`}
    >
      {/* Subtle top plate header */}
      <div
        className={`relative z-10 flex items-center justify-between border-b pb-4 ${
          isLight ? 'border-[#241c15]/15' : 'border-[#f4ede2]/12'
        }`}
      >
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.24em] ${
            isLight ? 'text-[#8b7355]' : 'text-[#c9a26a]'
          }`}
        >
          {entry.plate}
        </span>
        <span
          className={`font-editorial italic text-sm ${
            isLight ? 'text-[#5b4938]' : 'text-[#d8cab8]/80'
          }`}
        >
          {entry.label}
        </span>
      </div>

      {/* Main editorial copy */}
      <div className="relative z-10 my-8">
        <h3 className="font-editorial text-3xl font-medium italic leading-tight md:text-4xl">
          {entry.title}
        </h3>
        <p
          className={`mt-4 text-sm leading-relaxed md:text-base ${
            isLight ? 'text-[#3c3024]' : 'text-[#d8cab8]'
          }`}
        >
          {entry.quote}
        </p>
      </div>

      {/* Caption footer */}
      <div
        className={`relative z-10 border-t pt-4 font-mono text-[10px] uppercase tracking-[0.2em] ${
          isLight
            ? 'border-[#241c15]/15 text-[#7a634c]'
            : 'border-[#f4ede2]/10 text-[#9c8c78]'
        }`}
      >
        {entry.caption}
      </div>
    </article>
  );
}

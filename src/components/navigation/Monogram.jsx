export default function Monogram({ className = 'h-8 w-8' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="2"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      {/* Left vertical of H */}
      <path d="M16 46V18" stroke="currentColor" strokeWidth="4" strokeLinecap="square" />
      {/* Right vertical / A apex */}
      <path d="M30 46V18" stroke="currentColor" strokeWidth="4" strokeLinecap="square" />
      {/* Crossbar */}
      <path d="M16 32H30" stroke="currentColor" strokeWidth="3.5" strokeLinecap="square" />
      {/* Crimson precision diagonal slash + A leg */}
      <path d="M36 46L44.5 18L52 46" stroke="#e5e5e5" strokeWidth="3.5" strokeLinejoin="miter" />
      <path d="M38.5 36.5H49.5" stroke="#dc143c" strokeWidth="2.5" />
      <path d="M27 48L39 16" stroke="#dc143c" strokeWidth="1.75" opacity="0.85" />
    </svg>
  );
}

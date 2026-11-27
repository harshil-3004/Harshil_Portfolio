import { useRef } from 'react';
import useReducedMotion from '@/hooks/useReducedMotion';
import useMediaQuery from '@/hooks/useMediaQuery';

export default function MagneticButton({
  children,
  href,
  onClick,
  target,
  rel,
  variant = 'outline',
  className = '',
  type = 'button',
  ...rest
}) {
  const elRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const isFinePointer = useMediaQuery('(pointer: fine)');

  const handleMouseMove = (e) => {
    if (prefersReduced || !isFinePointer || !elRef.current) return;
    const rect = elRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
    elRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!elRef.current) return;
    elRef.current.style.transform = 'translate3d(0, 0, 0)';
  };

  const variants = {
    primary:
      'bg-[var(--color-white)] text-[var(--color-black)] border border-[var(--color-white)] hover:bg-[#dc143c] hover:border-[#dc143c] hover:text-white',
    outline:
      'bg-transparent text-[var(--color-white)] border border-white/25 hover:border-[#dc143c] hover:bg-[#dc143c]/10',
    crimson:
      'bg-[#dc143c] text-white border border-[#dc143c] hover:bg-white hover:text-black hover:border-white',
    warm:
      'bg-transparent text-[#f4ede2] border border-[#c9a26a]/45 hover:bg-[#c9a26a] hover:text-[#14110f]',
  };

  const baseClass = `group relative inline-flex items-center justify-center gap-2.5 px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] transition-[background-color,border-color,color,transform] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dc143c] ${
    variants[variant] || variants.outline
  } ${className}`;

  if (href) {
    return (
      <a
        ref={elRef}
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={baseClass}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={elRef}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={baseClass}
      {...rest}
    >
      {children}
    </button>
  );
}

import useScrollProgress from '@/hooks/useScrollProgress';

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2px] bg-white/5"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-[#d4d4d4] via-[#dc143c] to-[#dc143c]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

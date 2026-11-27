import { scrollToTarget } from '@/utils/scroll';

export default function ScrollIndicator() {
  return (
    <button
      type="button"
      onClick={() => scrollToTarget('#origin')}
      aria-label="Scroll to Chapter 01: The Origin"
      className="group flex flex-col items-center gap-2.5 text-neutral-400 transition-colors hover:text-white focus-visible:outline-none"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.28em]">
        Scroll
      </span>
      <span className="relative h-10 w-[1px] overflow-hidden bg-white/15">
        <span className="scroll-line-anim absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-transparent via-[#dc143c] to-white" />
      </span>
    </button>
  );
}

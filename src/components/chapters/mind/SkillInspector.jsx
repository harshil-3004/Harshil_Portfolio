import { motion } from 'framer-motion';
import { allSkills } from '@/data/skills';

export default function SkillInspector({ focusedSkill, onSelectSkill }) {
  return (
    <motion.aside
      key={focusedSkill?.id}
      initial={{ opacity: 0.7, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col justify-between border border-white/15 bg-gradient-to-b from-[#131317]/95 to-[#0a0a0c]/95 p-6 md:p-8 lg:col-span-4"
    >
      <div>
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#dc143c]">
            NODE INSPECTOR
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
            {focusedSkill?.clusterLabel}
          </span>
        </div>

        <h3 className="mt-6 font-display text-3xl font-bold tracking-tight chrome-gradient">
          {focusedSkill?.name}
        </h3>
        <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
          {focusedSkill?.layer}
        </p>

        <p className="mt-6 text-sm leading-relaxed text-neutral-300 md:text-base">
          {focusedSkill?.role}
        </p>

        <div className="mt-8">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
            CONNECTED ARCHITECTURE
          </p>
          <div className="flex flex-wrap gap-2">
            {focusedSkill?.connections.map((connId) => {
              const target = allSkills.find((s) => s.id === connId);
              if (!target) return null;
              return (
                <button
                  key={connId}
                  type="button"
                  onClick={() => onSelectSkill(target)}
                  className="border border-white/15 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-neutral-300 transition-colors hover:border-[#dc143c] hover:text-white"
                >
                  {target.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
        NO ARBITRARY PERCENTAGES — REAL ARCHITECTURAL ROLE
      </div>
    </motion.aside>
  );
}

import { useMemo, useState } from 'react';
import { allSkills, skillClusters } from '@/data/skills';
import SkillInspector from './SkillInspector';

// Coordinates arranged intentionally on a 1000x520 architectural telemetry canvas
const NODE_POSITIONS = {
  html: { x: 110, y: 120 },
  css: { x: 110, y: 260 },
  tailwind: { x: 120, y: 400 },
  mui: { x: 280, y: 420 },
  javascript: { x: 310, y: 195 },
  react: { x: 300, y: 95 },
  'rest-api': { x: 500, y: 135 },
  node: { x: 530, y: 270 },
  express: { x: 675, y: 205 },
  jwt: { x: 685, y: 365 },
  mongodb: { x: 855, y: 155 },
  mysql: { x: 865, y: 295 },
  sql: { x: 850, y: 425 },
  python: { x: 530, y: 430 },
  git: { x: 365, y: 335 },
};

export default function SkillConstellation({ activeCluster, onSelectSkill, activeSkill }) {
  const [hoveredId, setHoveredId] = useState(null);
  const focusId = hoveredId || activeSkill?.id;

  const focusedSkill = useMemo(
    () => allSkills.find((s) => s.id === focusId) || activeSkill,
    [focusId, activeSkill]
  );

  // Deduplicated architectural connection edges
  const edges = useMemo(() => {
    const seen = new Set();
    const list = [];
    allSkills.forEach((skill) => {
      skill.connections.forEach((targetId) => {
        const key = [skill.id, targetId].sort().join('--');
        if (!seen.has(key) && NODE_POSITIONS[skill.id] && NODE_POSITIONS[targetId]) {
          seen.add(key);
          list.push({ id: key, a: skill.id, b: targetId });
        }
      });
    });
    return list;
  }, []);

  const isHighlightedNode = (skill) => {
    if (activeCluster !== 'all' && skill.clusterId !== activeCluster) return false;
    if (!focusedSkill) return true;
    return (
      skill.id === focusedSkill.id ||
      focusedSkill.connections.includes(skill.id) ||
      skill.connections.includes(focusedSkill.id)
    );
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Desktop Spatial Constellation */}
      <div className="relative hidden overflow-hidden border border-white/15 bg-[#0a0a0c] p-4 lg:col-span-8 lg:block">
        {/* Subtle crimson Starboy ambient corner glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(220,20,60,0.16)_0%,transparent_70%)] blur-xl"
        />

        <svg
          viewBox="0 0 1000 500"
          className="h-[440px] w-full select-none"
          role="img"
          aria-label="Interactive technology stack constellation"
        >
          {/* Coordinate axis guide hairlines */}
          <line x1="0" y1="250" x2="1000" y2="250" stroke="rgba(255,255,255,0.04)" />
          <line x1="500" y1="0" x2="500" y2="500" stroke="rgba(255,255,255,0.04)" />

          {/* Connection lines */}
          {edges.map((edge) => {
            const p1 = NODE_POSITIONS[edge.a];
            const p2 = NODE_POSITIONS[edge.b];
            const isActiveEdge =
              focusedSkill &&
              (edge.a === focusedSkill.id || edge.b === focusedSkill.id);
            const matchesCluster =
              activeCluster === 'all' ||
              allSkills.find((s) => s.id === edge.a)?.clusterId === activeCluster ||
              allSkills.find((s) => s.id === edge.b)?.clusterId === activeCluster;

            return (
              <line
                key={edge.id}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={
                  isActiveEdge
                    ? '#dc143c'
                    : matchesCluster
                    ? 'rgba(200,200,200,0.18)'
                    : 'rgba(255,255,255,0.05)'
                }
                strokeWidth={isActiveEdge ? 1.8 : 1}
                strokeDasharray={isActiveEdge ? 'none' : '4 4'}
                className="transition-all duration-300"
              />
            );
          })}

          {/* Skill Nodes */}
          {allSkills.map((skill) => {
            const pos = NODE_POSITIONS[skill.id];
            if (!pos) return null;
            const highlighted = isHighlightedNode(skill);
            const isSelected = focusedSkill?.id === skill.id;

            return (
              <g
                key={skill.id}
                transform={`translate(${pos.x}, ${pos.y})`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredId(skill.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelectSkill(skill)}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${skill.name} (${skill.layer})`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectSkill(skill);
                  }
                }}
              >
                {isSelected && (
                  <circle
                    r="24"
                    fill="rgba(220,20,60,0.12)"
                    stroke="rgba(220,20,60,0.55)"
                    strokeWidth="1"
                  />
                )}
                <circle
                  r={isSelected ? 7 : 4.5}
                  fill={isSelected ? '#dc143c' : highlighted ? '#e5e5e5' : '#666666'}
                  className="transition-all duration-300"
                />
                <text
                  y="-14"
                  textAnchor="middle"
                  fill={isSelected ? '#ffffff' : highlighted ? '#e5e5e5' : '#7a7a82'}
                  fontSize="12"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="0.06em"
                  className="transition-colors duration-300"
                >
                  {skill.name}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
          <span>HOVER OR SELECT ANY NODE TO TRACE CONNECTIONS</span>
          <span className="text-[#dc143c]">15 CORE CAPABILITIES</span>
        </div>
      </div>

      {/* Mobile / Tablet Clean Architectural Matrix */}
      <div className="space-y-6 lg:hidden">
        {skillClusters
          .filter((c) => activeCluster === 'all' || c.id === activeCluster)
          .map((cluster) => (
            <div
              key={cluster.id}
              className="border border-white/15 bg-[#0e0e11] p-5"
            >
              <div className="mb-4 flex items-baseline justify-between border-b border-white/10 pb-2.5">
                <h3 className="font-display text-lg font-bold text-white">
                  <span className="mr-2 font-mono text-xs text-[#dc143c]">
                    {cluster.index}
                  </span>
                  {cluster.label}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                  {cluster.items.length} TOOLS
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {cluster.items.map((item) => {
                  const fullItem = allSkills.find((s) => s.id === item.id);
                  const isActive = activeSkill?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectSkill(fullItem)}
                      className={`border px-3 py-1.5 font-mono text-xs transition-colors ${
                        isActive
                          ? 'border-[#dc143c] bg-[#dc143c]/15 text-white'
                          : 'border-white/15 bg-black/50 text-neutral-300 hover:border-white/40'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
      </div>

      {/* Right-Hand Telemetry Inspector */}
      <SkillInspector focusedSkill={focusedSkill} onSelectSkill={onSelectSkill} />
    </div>
  );
}

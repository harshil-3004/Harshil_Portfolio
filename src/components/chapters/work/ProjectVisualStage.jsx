import { useState } from 'react';
import { Sparkles, CheckCircle2, Clock, Home, QrCode } from 'lucide-react';

const FYNO_PROMPTS = [
  {
    input: '"Spent 420 on coffee and snacks"',
    action: 'create_transactions',
    category: 'Food & Dining',
    amount: '420',
    note: 'AI parsed single expense + updated streak',
  },
  {
    input: '"Add Petrol 200 and Zudio 700"',
    action: 'create_transactions (batch)',
    category: 'Travel + Shopping',
    amount: '200 + 700',
    note: 'Multi-item batch extraction via Gemini',
  },
  {
    input: '"How did I spend more this week?"',
    action: 'smart_insights_query',
    category: 'Weekly Analytics',
    amount: 'Insight Ready',
    note: 'HabitAnalyzerService + FinancialContextBuilder',
  },
];

export default function ProjectVisualStage({ project }) {
  const [fynoIndex, setFynoIndex] = useState(0);
  const [dwellioMode, setDwellioMode] = useState('implemented');

  if (project.id === 'fyno') {
    const activeSample = FYNO_PROMPTS[fynoIndex];
    return (
      <div className="relative overflow-hidden border border-white/15 bg-gradient-to-br from-[#14090c] via-[#0b0b0e] to-[#08080a] p-6 md:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(220,20,60,0.22)_0%,transparent_70%)] blur-xl"
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#dc143c]">
            <Sparkles className="h-3.5 w-3.5" />
            FYNN AI // INTERACTIVE INTENT DEMO
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
            Expo SDK 54 · Gemini API
          </span>
        </div>

        {/* Selectable Prompts */}
        <div className="relative z-10 mt-5 flex flex-wrap gap-2">
          {FYNO_PROMPTS.map((item, idx) => (
            <button
              key={item.input}
              type="button"
              onClick={() => setFynoIndex(idx)}
              className={`border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                fynoIndex === idx
                  ? 'border-[#dc143c] bg-[#dc143c]/20 text-white'
                  : 'border-white/15 bg-black/50 text-neutral-400 hover:border-white/35 hover:text-white'
              }`}
            >
              {item.input}
            </button>
          ))}
        </div>

        {/* Simulated Architecture Pipeline Telemetry */}
        <div className="relative z-10 mt-6 grid grid-cols-1 gap-4 border border-white/10 bg-black/65 p-5 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              DETECTED ACTION
            </p>
            <p className="mt-1.5 font-mono text-xs text-[#dc143c]">
              {activeSample.action}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              STRUCTURED CATEGORY
            </p>
            <p className="mt-1.5 font-display text-sm font-semibold text-white">
              {activeSample.category}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              EXTRACTED VALUE
            </p>
            <p className="mt-1.5 font-display text-sm font-semibold text-neutral-200">
              {activeSample.amount}
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
          <span>PIPELINE: {activeSample.note}</span>
          <span className="hidden text-neutral-600 sm:inline">9 CURRENCIES · CSV/PDF</span>
        </div>
      </div>
    );
  }

  // Dwellio Distinct Architectural Warm-Titanium Showcase
  return (
    <div className="relative overflow-hidden border border-[#d4a574]/30 bg-gradient-to-br from-[#191612] via-[#11100e] to-[#0a0a0a] p-6 md:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(212,165,116,0.18)_0%,transparent_70%)] blur-xl"
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#d4a574]/20 pb-4">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#d4a574]">
          <Home className="h-3.5 w-3.5" />
          DWELLIO PWA // HOUSEHOLD CONSOLE
        </span>

        <div className="inline-flex border border-[#d4a574]/30 bg-black/50 p-0.5">
          <button
            type="button"
            onClick={() => setDwellioMode('implemented')}
            className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
              dwellioMode === 'implemented'
                ? 'bg-[#d4a574] text-[#11100e]'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Implemented Core
          </button>
          <button
            type="button"
            onClick={() => setDwellioMode('planned')}
            className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
              dwellioMode === 'planned'
                ? 'bg-[#d4a574] text-[#11100e]'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Backend Roadmap
          </button>
        </div>
      </div>

      {dwellioMode === 'implemented' ? (
        <div className="relative z-10 mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: 'SHARED BILLS', title: 'Rent & Electricity', detail: 'Split & balance ledger' },
            { label: 'DAILY LOGISTICS', title: 'Meals & Alerts', detail: 'Household notifications' },
            { label: 'ONBOARDING', title: 'QR / Code Invite', detail: 'Member room access', icon: true },
          ].map((card) => (
            <div
              key={card.label}
              className="border border-[#d4a574]/20 bg-black/50 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d4a574]">
                  {card.label}
                </span>
                {card.icon ? (
                  <QrCode className="h-3.5 w-3.5 text-[#d4a574]" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400/80" />
                )}
              </div>
              <p className="mt-2 font-display text-sm font-semibold text-[#f4ede2]">
                {card.title}
              </p>
              <p className="mt-1 font-mono text-[11px] text-neutral-400">
                {card.detail}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="relative z-10 mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: 'PLANNED API', title: 'Node.js + Express.js', detail: 'REST endpoints & auth' },
            { label: 'PLANNED DB', title: 'MongoDB Integration', detail: 'Persistent household schemas' },
            { label: 'PLANNED SYNC', title: 'Cross-Device State', detail: 'Beyond localStorage' },
          ].map((card) => (
            <div
              key={card.label}
              className="border border-dashed border-[#d4a574]/30 bg-black/40 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                  {card.label}
                </span>
                <Clock className="h-3.5 w-3.5 text-[#d4a574]" />
              </div>
              <p className="mt-2 font-display text-sm font-semibold text-[#f4ede2]">
                {card.title}
              </p>
              <p className="mt-1 font-mono text-[11px] text-neutral-500">
                {card.detail}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="relative z-10 mt-5 flex items-center justify-between border-t border-[#d4a574]/15 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
        <span>STATE: CONTEXT API + USEREDUCER + LOCALSTORAGE</span>
        <span className="text-[#d4a574]">INSTALLABLE PWA</span>
      </div>
    </div>
  );
}

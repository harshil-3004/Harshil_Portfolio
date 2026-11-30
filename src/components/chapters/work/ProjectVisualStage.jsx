import { useState } from 'react';
import { Sparkles, CheckCircle2, Home, QrCode, Film, Ticket } from 'lucide-react';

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

const MOVIGO_SEATS = [
  { id: 'A1', status: 'available' },
  { id: 'A2', status: 'locked' },
  { id: 'A3', status: 'available' },
  { id: 'A4', status: 'available' },
  { id: 'A5', status: 'locked' },
  { id: 'B1', status: 'available' },
  { id: 'B2', status: 'available' },
  { id: 'B3', status: 'available' },
  { id: 'B4', status: 'locked' },
  { id: 'B5', status: 'available' },
];

export default function ProjectVisualStage({ project }) {
  const [fynoIndex, setFynoIndex] = useState(0);
  const [dwellioMode, setDwellioMode] = useState('core');
  const [selectedSeats, setSelectedSeats] = useState(['B2', 'B3']);

  const toggleSeat = (seatId, status) => {
    if (status === 'locked') return;
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((id) => id !== seatId) : [...prev, seatId]
    );
  };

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

  if (project.id === 'movigo') {
    return (
      <div className="relative overflow-hidden border border-white/15 bg-gradient-to-br from-[#16080b] via-[#0b0b0e] to-[#08080a] p-6 md:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(220,20,60,0.22)_0%,transparent_70%)] blur-xl"
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#dc143c]">
            <Film className="h-3.5 w-3.5" />
            MOVIGO // LIVE SOCKET.IO SEAT CONSOLE
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-400">
            LIVE · MOVIGOLIVE.VERCEL.APP
          </span>
        </div>

        {/* Mini Interactive Cinema Seat Grid */}
        <div className="relative z-10 mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="border border-white/10 bg-black/60 p-4 lg:col-span-7">
            <div className="mb-3 h-1 w-full bg-gradient-to-r from-transparent via-[#dc143c]/60 to-transparent" />
            <p className="mb-4 text-center font-mono text-[9px] uppercase tracking-[0.28em] text-neutral-500">
              SCREEN 01 // INTERACTIVE SEAT LOCK DEMO
            </p>
            <div className="mx-auto grid max-w-xs grid-cols-5 gap-2">
              {MOVIGO_SEATS.map((seat) => {
                const isSelected = selectedSeats.includes(seat.id);
                const isLocked = seat.status === 'locked';
                return (
                  <button
                    key={seat.id}
                    type="button"
                    disabled={isLocked}
                    onClick={() => toggleSeat(seat.id, seat.status)}
                    className={`border py-1.5 font-mono text-[10px] transition-colors ${
                      isLocked
                        ? 'cursor-not-allowed border-white/10 bg-white/5 text-neutral-600'
                        : isSelected
                          ? 'border-[#dc143c] bg-[#dc143c]/25 text-white'
                          : 'border-white/20 bg-black text-neutral-300 hover:border-white/45'
                    }`}
                  >
                    {seat.id}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 font-mono text-[9px] uppercase tracking-wider text-neutral-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 border border-white/30 bg-black" /> Available
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 border border-[#dc143c] bg-[#dc143c]/40" /> Selected
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 border border-white/10 bg-white/10" /> Locked
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="border border-white/10 bg-black/65 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                ACTIVE SEAT HOLD
              </p>
              <p className="mt-1.5 font-display text-sm font-semibold text-white">
                {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'No seats selected'}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#dc143c]">
                Socket.io room lock synchronized
              </p>
            </div>
            <div className="border border-white/10 bg-black/65 p-4">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                  TICKET &amp; ENTRY PIPELINE
                </p>
                <Ticket className="h-3.5 w-3.5 text-[#dc143c]" />
              </div>
              <p className="mt-1.5 font-display text-sm font-semibold text-neutral-200">
                QR Verification + PDF Receipt
              </p>
              <p className="mt-1 font-mono text-[10px] text-neutral-400">
                Loyalty rewards &amp; admin scanner ready
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
          <span>REAL-TIME SEATING · ADMIN CONSOLE · LOYALTY STORE</span>
          <span className="hidden text-neutral-500 sm:inline">MERN + SOCKET.IO</span>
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
            onClick={() => setDwellioMode('core')}
            className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
              dwellioMode === 'core'
                ? 'bg-[#d4a574] text-[#11100e]'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Household Core
          </button>
          <button
            type="button"
            onClick={() => setDwellioMode('backend')}
            className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
              dwellioMode === 'backend'
                ? 'bg-[#d4a574] text-[#11100e]'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Full-Stack Engine
          </button>
        </div>
      </div>

      {dwellioMode === 'core' ? (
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
            { label: 'REST API', title: 'Node.js + Express.js', detail: 'Endpoints & auth flow' },
            { label: 'DATABASE', title: 'MongoDB Persistence', detail: 'Household & bill schemas' },
            { label: 'SYNCED STATE', title: 'Multi-Room Access', detail: 'Shared roommate updates' },
          ].map((card) => (
            <div
              key={card.label}
              className="border border-[#d4a574]/20 bg-black/50 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d4a574]">
                  {card.label}
                </span>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400/80" />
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
      )}

      <div className="relative z-10 mt-5 flex items-center justify-between border-t border-[#d4a574]/15 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
        <span>STACK: REACT PWA · NODE.JS · EXPRESS · MONGODB</span>
        <span className="text-[#d4a574]">INSTALLABLE PWA</span>
      </div>
    </div>
  );
}

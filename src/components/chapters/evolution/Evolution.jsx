import EvolutionIntro from './EvolutionIntro';
import DeveloperProfile from './DeveloperProfile';
import EvolutionTimeline from './EvolutionTimeline';
import PhilosophySection from './PhilosophySection';
import PersonalInfluences from './PersonalInfluences';

export default function Evolution() {
  return (
    <section
      id="evolution"
      className="film-grain relative z-10 overflow-x-clip border-t border-[#c9a26a]/20 bg-gradient-to-b from-[#0a0a0c]/52 via-[#0e0c0b]/48 to-[#08080a]/55 px-5 py-24 text-[#f4ede2] md:px-10 md:py-32"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #f4ede2 1px, transparent 1px), linear-gradient(to bottom, #f4ede2 1px, transparent 1px)',
          backgroundSize: '96px 96px',
        }}
      />

      {/* Atmospheric ambient depth glows (champagne + subtle M-blue) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-28 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(201,162,106,0.12)_0%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-[42%] h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(43,125,233,0.08)_0%,transparent_72%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <EvolutionIntro />
        <DeveloperProfile />
        <EvolutionTimeline />
        <PhilosophySection />
        <PersonalInfluences />
      </div>
    </section>
  );
}

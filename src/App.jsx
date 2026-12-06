import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import SmoothScroll from './components/shared/SmoothScroll';
import GrainOverlay from './components/shared/GrainOverlay';
import CustomCursor from './components/shared/CustomCursor';
import IntroAnimation from './components/intro/IntroAnimation';
import Navbar from './components/navigation/Navbar';
import ScrollProgress from './components/navigation/ScrollProgress';
import ChapterNav from './components/navigation/ChapterNav';
import useActiveChapter from './hooks/useActiveChapter';
import Hero from './components/hero/Hero';
import Origin from './components/chapters/origin/Origin';
import Mind from './components/chapters/mind/Mind';
import Evolution from './components/chapters/evolution/Evolution';
import Work from './components/chapters/work/Work';
import Contact from './components/contact/Contact';

const UniverseCanvas = lazy(() => import('./components/three/UniverseCanvas'));

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const activeChapter = useActiveChapter();
  const [introDone, setIntroDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    return sessionStorage.getItem('ha_intro_seen') === 'true';
  });
  const [introPhase, setIntroPhase] = useState(() =>
    introDone ? 'done' : 'writing'
  );

  useEffect(() => {
    if (introDone) {
      ScrollTrigger.refresh();
    }
  }, [introDone]);

  const handlePhaseChange = useCallback((nextPhase) => {
    setIntroPhase(nextPhase);
  }, []);

  const handleIntroComplete = useCallback(() => {
    sessionStorage.setItem('ha_intro_seen', 'true');
    setIntroPhase('done');
    setIntroDone(true);
  }, []);

  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>Harshil Antala — MERN Stack &amp; Full Stack Developer Portfolio</title>
        <meta
          name="description"
          content="Portfolio of Harshil Antala, a MERN Stack and Full Stack Developer from India building React, Node.js, Express.js, and MongoDB applications including Fyno, Dwellio, and MoviGo."
        />
        <link rel="canonical" href="https://harshilx.vercel.app/" />
      </Helmet>

      <Suspense fallback={null}>
        <UniverseCanvas />
      </Suspense>

      {!introDone && (
        <IntroAnimation
          onPhaseChange={handlePhaseChange}
          onComplete={handleIntroComplete}
        />
      )}

      <SmoothScroll>
        {introDone && <GrainOverlay />}
        <CustomCursor />
        <ScrollProgress />
        <Navbar activeChapter={activeChapter} />
        <ChapterNav activeChapter={activeChapter} />

        <main>
          <Hero introPhase={introPhase} />
          <Origin />
          <Mind />
          <Evolution />
          <Work />
        </main>

        <Contact />
      </SmoothScroll>
    </>
  );
}

import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import SmoothScroll from './components/shared/SmoothScroll';
import GrainOverlay from './components/shared/GrainOverlay';
import CustomCursor from './components/shared/CustomCursor';
import Navbar from './components/navigation/Navbar';
import ScrollProgress from './components/navigation/ScrollProgress';
import ChapterNav from './components/navigation/ChapterNav';
import useActiveChapter from './hooks/useActiveChapter';
import Hero from './components/hero/Hero';
import IntroAnimation from './components/intro/IntroAnimation';

const UniverseCanvas = lazy(() => import('./components/three/UniverseCanvas'));
const Origin = lazy(() => import('./components/chapters/origin/Origin'));
const Mind = lazy(() => import('./components/chapters/mind/Mind'));
const Evolution = lazy(() => import('./components/chapters/evolution/Evolution'));
const Work = lazy(() => import('./components/chapters/work/Work'));
const Contact = lazy(() => import('./components/contact/Contact'));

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
  const [deferredReady, setDeferredReady] = useState(false);

  // Defer background WebGL & below-the-fold chunks until after first paint / idle
  useEffect(() => {
    const activate = () => setDeferredReady(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(activate, { timeout: 450 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(activate, 140);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (introDone) {
      ScrollTrigger.refresh();
    }
  }, [introDone, deferredReady]);

  const handlePhaseChange = useCallback((nextPhase) => {
    setIntroPhase(nextPhase);
  }, []);

  const handleIntroComplete = useCallback(() => {
    sessionStorage.setItem('ha_intro_seen', 'true');
    setIntroPhase('done');
    setIntroDone(true);
  }, []);

  const shouldMountUniverse = deferredReady && introDone;
  const shouldMountChapters = introDone;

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

      {shouldMountUniverse && (
        <Suspense fallback={null}>
          <UniverseCanvas />
        </Suspense>
      )}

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

          {shouldMountChapters && (
            <>
              <Suspense fallback={<div id="origin" className="min-h-[60vh]" aria-hidden="true" />}>
                <Origin />
              </Suspense>

              <Suspense fallback={<div id="mind" className="min-h-[60vh]" aria-hidden="true" />}>
                <Mind />
              </Suspense>

              <Suspense fallback={<div id="evolution" className="min-h-[80vh]" aria-hidden="true" />}>
                <Evolution />
              </Suspense>

              <Suspense fallback={<div id="work" className="min-h-[80vh]" aria-hidden="true" />}>
                <Work />
              </Suspense>
            </>
          )}
        </main>

        {shouldMountChapters && (
          <Suspense fallback={<footer id="contact" className="min-h-[40vh]" aria-hidden="true" />}>
            <Contact />
          </Suspense>
        )}
      </SmoothScroll>
    </>
  );
}

import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TwoLensesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const centerPillRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.7,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        leftCardRef.current,
        { x: '-60vw', rotateY: 14, opacity: 0 },
        { x: 0, rotateY: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        rightCardRef.current,
        { x: '60vw', rotateY: -14, opacity: 0 },
        { x: 0, rotateY: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        centerPillRef.current,
        { scale: 0.7, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'back.out(1.6)' },
        0.15
      );

      // SETTLE (30% - 70%): Hold

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        leftCardRef.current,
        { x: 0, y: 0, rotateZ: 0, opacity: 1 },
        { x: '-30vw', y: '30vh', rotateZ: -6, opacity: 0.25, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo(
        rightCardRef.current,
        { x: 0, y: 0, rotateZ: 0, opacity: 1 },
        { x: '30vw', y: '30vh', rotateZ: 6, opacity: 0.25, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo(
        centerPillRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.85
      );

      // Violet transition wipe from bottom
      scrollTl.fromTo(
        wipeRef.current,
        { y: '100%' },
        { y: '0%', ease: 'none' },
        0.80
      );

      scrollTl.to(
        [leftCardRef.current, rightCardRef.current],
        { opacity: 0, duration: 0.05 },
        0.95
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-dark overflow-hidden"
    >
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Left Image Card */}
        <div
          ref={leftCardRef}
          className="absolute left-[3vw] sm:left-[5vw] top-[15vh] sm:top-[10vh] w-[44vw] sm:w-[42vw] h-[70vh] sm:h-[80vh] rounded-3xl sm:rounded-4xl overflow-hidden shadow-card"
          style={{ perspective: '1000px' }}
        >
          <img
            src="/workspace_overhead.jpg"
            alt="Design Workspace"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
          
          {/* Mobile Label */}
          <div className="absolute bottom-4 left-4 sm:hidden">
            <span className="text-xs font-mono text-white/60 uppercase tracking-wider">Design</span>
          </div>
        </div>

        {/* Right Image Card */}
        <div
          ref={rightCardRef}
          className="absolute right-[3vw] sm:right-[5vw] top-[15vh] sm:top-[10vh] w-[44vw] sm:w-[42vw] h-[70vh] sm:h-[80vh] rounded-3xl sm:rounded-4xl overflow-hidden shadow-card"
          style={{ perspective: '1000px' }}
        >
          <img
            src="/code_screen.jpg"
            alt="Code Screen"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
          
          {/* Mobile Label */}
          <div className="absolute bottom-4 right-4 sm:hidden">
            <span className="text-xs font-mono text-white/60 uppercase tracking-wider">Engineering</span>
          </div>
        </div>

        {/* Center Pill */}
        <div
          ref={centerPillRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
        >
          <div className="px-6 py-4 sm:px-8 sm:py-5 rounded-full bg-dark/85 border border-white/[0.08] backdrop-blur-sm">
            <span className="font-display font-semibold text-lg sm:text-2xl text-white">
              Design <span className="text-lime">•</span> Engineering
            </span>
          </div>
        </div>
      </div>

      {/* Violet Transition Wipe */}
      <div
        ref={wipeRef}
        className="absolute inset-0 bg-violet z-20 pointer-events-none"
        style={{ transform: 'translateY(100%)' }}
      />
    </section>
  );
};

export default TwoLensesSection;

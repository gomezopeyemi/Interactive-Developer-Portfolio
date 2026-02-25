import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Rocket, Layers, Code2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ImpactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        imageRef.current,
        { x: '60vw', rotateY: -18, opacity: 0 },
        { x: 0, rotateY: 0, opacity: 1, ease: 'none' },
        0
      );

      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        scrollTl.fromTo(
          words,
          { x: '-10vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0
        );
      }

      scrollTl.fromTo(
        [bodyRef.current, pillsRef.current, captionRef.current],
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.03, ease: 'none' },
        0.1
      );

      // SETTLE (30% - 70%): Hold

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        contentRef.current,
        { x: 0, opacity: 1 },
        { x: '-55vw', opacity: 0.25, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo(
        imageRef.current,
        { x: 0, opacity: 1 },
        { x: '55vw', opacity: 0.25, ease: 'power2.in' },
        0.70
      );

      // Transition wipe from left
      scrollTl.fromTo(
        wipeRef.current,
        { x: '-100%' },
        { x: '0%', ease: 'none' },
        0.78
      );

      scrollTl.to(
        [contentRef.current, imageRef.current],
        { opacity: 0, duration: 0.05 },
        0.95
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full h-screen bg-dark overflow-hidden"
    >
      <div className="relative w-full h-full flex items-center justify-center px-4 sm:px-6 lg:px-0">
        {/* Left Content Panel */}
        <div
          ref={contentRef}
          className="lg:absolute lg:left-[5vw] lg:top-[10vh] lg:w-[41vw] lg:h-[80vh] flex flex-col justify-center px-4 lg:px-0 z-10"
        >
          {/* Headline */}
          <h2
            ref={headlineRef}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-white mb-4 lg:mb-6"
            style={{ lineHeight: 1.05 }}
          >
            <span className="word inline-block">Designed</span>{' '}
            <span className="word inline-block">for</span>{' '}
            <span className="word inline-block text-lime">impact.</span>
          </h2>

          {/* Body */}
          <p
            ref={bodyRef}
            className="text-base sm:text-lg text-white/70 max-w-md lg:max-w-none mb-6 lg:mb-8 leading-relaxed"
          >
            I prototype fast, polish obsessively, and ship with performance in
            mind. From zero to MVP, I focus on the details that make products
            feel premium.
          </p>

          {/* Stat Pills */}
          <div ref={pillsRef} className="flex flex-col gap-3 mb-6">
            <div className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] w-fit">
              <Rocket size={18} className="text-lime" />
              <span className="text-sm text-white/80">12+ shipped side projects</span>
            </div>
            <div className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] w-fit">
              <Layers size={18} className="text-violet" />
              <span className="text-sm text-white/80">Design + frontend + backend</span>
            </div>
          </div>

          {/* Tech Stack Caption */}
          <p
            ref={captionRef}
            className="font-mono text-xs text-white/40 flex items-center gap-2"
          >
            <Code2 size={14} />
            React • TypeScript • Node • Postgres • Tailwind
          </p>
        </div>

        {/* Right Image Card */}
        <div
          ref={imageRef}
          className="hidden lg:block absolute left-[52vw] top-[10vh] w-[43vw] h-[80vh] rounded-4xl overflow-hidden shadow-card"
          style={{ perspective: '1000px' }}
        >
          <img
            src="/laptop_detail.jpg"
            alt="Laptop Detail"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/50 via-transparent to-transparent" />
        </div>

        {/* Mobile Image */}
        <div className="lg:hidden absolute bottom-0 left-0 right-0 h-[40vh] opacity-20 pointer-events-none">
          <img
            src="/laptop_detail.jpg"
            alt="Laptop Detail"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Transition Wipe Panel */}
      <div
        ref={wipeRef}
        className="absolute inset-0 bg-dark z-20 pointer-events-none"
        style={{ transform: 'translateX(-100%)' }}
      />
    </section>
  );
};

export default ImpactSection;

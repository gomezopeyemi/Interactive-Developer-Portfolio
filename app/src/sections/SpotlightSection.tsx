import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const SpotlightSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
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
        { scale: 1.08, opacity: 0.9 },
        { scale: 1, opacity: 1, ease: 'none' },
        0
      );

      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        scrollTl.fromTo(
          words,
          { y: '12vh', opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0.05
        );
      }

      scrollTl.fromTo(
        contentRef.current?.querySelectorAll('.fade-up') || [],
        { y: '6vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.04, ease: 'none' },
        0.15
      );

      // SETTLE (30% - 70%): Hold

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        contentRef.current,
        { y: 0, opacity: 1 },
        { y: '18vh', opacity: 0.25, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo(
        imageRef.current,
        { scale: 1, opacity: 1 },
        { scale: 0.96, opacity: 0.35, ease: 'power2.in' },
        0.70
      );

      // Black transition wipe from top
      scrollTl.fromTo(
        wipeRef.current,
        { y: '-100%' },
        { y: '0%', ease: 'none' },
        0.82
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
      className="relative w-full h-screen overflow-hidden"
    >
      {/* Full-bleed Image Background */}
      <div ref={imageRef} className="absolute inset-0">
        <img
          src="/purple_portrait.jpg"
          alt="Gomez Full Portrait"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/40 to-black/55" />
      </div>

      {/* Violet Background Tint */}
      <div className="absolute inset-0 bg-violet/30 mix-blend-multiply" />

      {/* Center Content */}
      <div
        ref={contentRef}
        className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6 text-center"
      >
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white mb-4 lg:mb-6 max-w-4xl"
          style={{ lineHeight: 1.05 }}
        >
          <span className="word inline-block">I</span>{' '}
          <span className="word inline-block">turn</span>{' '}
          <span className="word inline-block">ideas</span>{' '}
          <span className="word inline-block">into</span>{' '}
          <span className="word inline-block text-lime">products.</span>
        </h2>

        {/* Body */}
        <p className="fade-up text-base sm:text-lg text-white/80 max-w-xl mb-6 lg:mb-8 leading-relaxed">
          From concept to deployment, I work across the stack to ship features
          people actually use.
        </p>

        {/* CTA */}
        <button className="fade-up pill-primary group">
          <span>Read case studies</span>
          <ArrowRight
            size={16}
            className="ml-2 transition-transform group-hover:translate-x-1"
          />
        </button>
      </div>

      {/* Black Transition Wipe */}
      <div
        ref={wipeRef}
        className="absolute inset-0 bg-dark z-20 pointer-events-none"
        style={{ transform: 'translateY(-100%)' }}
      />
    </section>
  );
};

export default SpotlightSection;

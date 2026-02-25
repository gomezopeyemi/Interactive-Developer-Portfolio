import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Download } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);

  // Load animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Image card entrance
      tl.fromTo(
        imageRef.current,
        { opacity: 0, x: '-12vw', scale: 0.98 },
        { opacity: 1, x: 0, scale: 1, duration: 1 },
        0
      );

      // Headline words entrance
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        tl.fromTo(
          words,
          { opacity: 0, y: 40, rotateX: 18 },
          { opacity: 1, y: 0, rotateX: 0, duration: 0.6, stagger: 0.06 },
          0.2
        );
      }

      // Eyebrow, body, CTAs
      tl.fromTo(
        [eyebrowRef.current, bodyRef.current, ctaRef.current],
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
        0.5
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll animation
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
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([imageRef.current, contentRef.current], {
              opacity: 1,
              x: 0,
              rotateY: 0,
            });
            gsap.set(wipeRef.current, { x: '100%' });
          },
        },
      });

      // SETTLE phase (0% - 70%): Hold position
      // No animation needed - content stays visible

      // EXIT phase (70% - 100%)
      scrollTl.fromTo(
        imageRef.current,
        { x: 0, rotateY: 0, opacity: 1 },
        { x: '-55vw', rotateY: 10, opacity: 0.25, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo(
        contentRef.current,
        { x: 0, opacity: 1 },
        { x: '55vw', opacity: 0.25, ease: 'power2.in' },
        0.70
      );

      // Transition wipe
      scrollTl.fromTo(
        wipeRef.current,
        { x: '100%' },
        { x: '0%', ease: 'none' },
        0.78
      );

      // Final fade
      scrollTl.to(
        [imageRef.current, contentRef.current],
        { opacity: 0, duration: 0.05 },
        0.95
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToWork = () => {
    const element = document.getElementById('work');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full h-screen bg-dark overflow-hidden"
    >
      {/* Content Container */}
      <div className="relative w-full h-full flex items-center justify-center px-4 sm:px-6 lg:px-0">
        {/* Left Image Card */}
        <div
          ref={imageRef}
          className="hidden lg:block absolute left-[5vw] top-[10vh] w-[42vw] h-[80vh] rounded-4xl overflow-hidden shadow-card"
          style={{ perspective: '1000px' }}
        >
          <img
            src="/hero_portrait.jpg"
            alt="Gomez Portrait"
            className="w-full h-full object-cover"
          />
          {/* Subtle overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent" />
        </div>

        {/* Right Content Panel */}
        <div
          ref={contentRef}
          className="lg:absolute lg:left-[54vw] lg:top-[10vh] lg:w-[41vw] lg:h-[80vh] flex flex-col justify-center px-4 lg:px-0"
        >
          {/* Mobile Image */}
          <div className="lg:hidden w-32 h-32 sm:w-40 sm:h-40 rounded-3xl overflow-hidden shadow-card mb-6 mx-auto">
            <img
              src="/hero_portrait.jpg"
              alt="Gomez Portrait"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Eyebrow */}
          <p
            ref={eyebrowRef}
            className="font-mono text-xs sm:text-sm text-white/60 uppercase tracking-[0.15em] mb-4 lg:mb-6"
          >
            Software Engineer & Startup Builder
          </p>

          {/* Headline */}
          <h1
            ref={headlineRef}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white mb-4 lg:mb-6"
            style={{ lineHeight: 1.05 }}
          >
            <span className="word inline-block">I'm</span>{' '}
            <span className="word inline-block text-lime">Gomez.</span>
          </h1>

          {/* Body */}
          <p
            ref={bodyRef}
            className="text-base sm:text-lg text-white/70 max-w-md lg:max-w-none mb-6 lg:mb-8 leading-relaxed"
          >
            I design interfaces that feel intuitive and write code that scales.
            Right now, I'm building products that help people work smarter—while
            still in high school.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              onClick={scrollToWork}
              className="pill-primary group"
            >
              <span>View selected work</span>
              <ArrowRight
                size={16}
                className="ml-2 transition-transform group-hover:translate-x-1"
              />
            </button>
            <button className="pill-outline group">
              <span>Download résumé</span>
              <Download
                size={16}
                className="ml-2 transition-transform group-hover:translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Transition Wipe Panel */}
      <div
        ref={wipeRef}
        className="absolute inset-0 bg-dark z-20 pointer-events-none"
        style={{ transform: 'translateX(100%)' }}
      />
    </section>
  );
};

export default HeroSection;

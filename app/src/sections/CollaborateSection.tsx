import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CollaborateSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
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
        { y: '-70vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        headlineRef.current,
        { x: '-40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.05
      );

      scrollTl.fromTo(
        ctaRef.current,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.1
      );

      // SETTLE (30% - 70%): Hold

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        imageRef.current,
        { y: 0, opacity: 1 },
        { y: '-24vh', opacity: 0.25, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo(
        [headlineRef.current, ctaRef.current],
        { y: 0, opacity: 1 },
        { y: '18vh', opacity: 0.25, ease: 'power2.in' },
        0.70
      );

      // Black transition wipe from bottom
      scrollTl.fromTo(
        wipeRef.current,
        { y: '100%' },
        { y: '0%', ease: 'none' },
        0.82
      );

      scrollTl.to(
        [imageRef.current, headlineRef.current, ctaRef.current],
        { opacity: 0, duration: 0.05 },
        0.95
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full h-screen bg-dark overflow-hidden"
    >
      <div className="relative w-full h-full flex flex-col justify-center px-4 sm:px-6 lg:px-[5vw]">
        {/* Top Wide Image Card */}
        <div
          ref={imageRef}
          className="absolute top-[8vh] left-[5vw] right-[5vw] h-[46vh] rounded-3xl lg:rounded-4xl overflow-hidden shadow-card"
        >
          <img
            src="/collab_hands.jpg"
            alt="Collaboration"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
        </div>

        {/* Bottom Content */}
        <div className="absolute bottom-[8vh] left-[5vw] right-[5vw] flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-12">
          {/* Headline */}
          <h2
            ref={headlineRef}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-white"
            style={{ lineHeight: 1.05 }}
          >
            Let's build <br className="hidden sm:block" />
            <span className="text-lime">together.</span>
          </h2>

          {/* CTA Block */}
          <div ref={ctaRef} className="lg:max-w-sm">
            <p className="text-base text-white/70 mb-4 leading-relaxed">
              I'm open to collaborations, freelance work, and early-stage teams
              that care about craft.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="pill-primary group">
                <span>Start a conversation</span>
                <ArrowRight
                  size={16}
                  className="ml-2 transition-transform group-hover:translate-x-1"
                />
              </button>
            </div>
            
            <div className="flex items-center gap-2 mt-4 text-sm text-white/40">
              <Mail size={14} />
              <span className="font-mono">gomezopeyemi@gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Black Transition Wipe */}
      <div
        ref={wipeRef}
        className="absolute inset-0 bg-dark z-20 pointer-events-none"
        style={{ transform: 'translateY(100%)' }}
      />
    </section>
  );
};

export default CollaborateSection;

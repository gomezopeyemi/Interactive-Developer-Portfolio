import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, Eye, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const principles = [
  {
    icon: Zap,
    title: 'Prototype fast',
    description:
      'I ship the simplest version that proves value, then iterate. Speed beats perfection in the early days.',
  },
  {
    icon: Eye,
    title: 'Design in context',
    description:
      'UI decisions are driven by real use cases, not trends. Every pixel serves a purpose.',
  },
  {
    icon: Sparkles,
    title: 'Own the details',
    description:
      'Animations, copy, and performance all matter. The magic is in the details.',
  },
];

const PrinciplesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      const cards = cardsRef.current?.querySelectorAll('.principle-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-dark py-20 lg:py-32"
    >
      <div className="w-full px-6 lg:px-12">
        {/* Heading Block */}
        <div
          ref={headingRef}
          className="max-w-2xl mx-auto text-center mb-12 lg:mb-16"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4 lg:mb-6">
            How I <span className="text-lime">build</span>
          </h2>
          <p className="text-base sm:text-lg text-white/60 leading-relaxed">
            A few principles that guide every project—whether it's a weekend
            experiment or a product used by thousands.
          </p>
        </div>

        {/* Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto"
        >
          {principles.map((principle, index) => (
            <div
              key={index}
              className="principle-card group p-6 lg:p-8 rounded-3xl bg-white/[0.03] border border-white/[0.08] transition-all duration-300 hover:-translate-y-1.5 hover:border-lime/35"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-2xl bg-lime/10 flex items-center justify-center mb-5 group-hover:bg-lime/20 transition-colors">
                <principle.icon size={24} className="text-lime" />
              </div>

              {/* Title */}
              <h3 className="font-display font-semibold text-xl text-white mb-3">
                {principle.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-white/60 leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrinciplesSection;

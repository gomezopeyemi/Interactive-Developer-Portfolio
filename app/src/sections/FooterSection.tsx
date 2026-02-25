import { useState, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Copy, Check, Github, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FooterSection = () => {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText('gomezopeyemi@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-dark py-16 lg:py-24"
    >
      <div className="w-full px-6 lg:px-12">
        <div
          ref={contentRef}
          className="max-w-2xl mx-auto text-center"
        >
          {/* Headline */}
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Thanks for <span className="text-lime">visiting.</span>
          </h2>

          {/* Body */}
          <p className="text-base sm:text-lg text-white/60 mb-8 leading-relaxed">
            If you have an idea, a question, or just want to talk, shop or reach out.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button
              onClick={copyEmail}
              className="pill-primary group min-w-[160px] justify-center"
            >
              {copied ? (
                <>
                  <Check size={16} className="mr-2" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={16} className="mr-2" />
                  <span>Copy email</span>
                </>
              )}
            </button>
            
            <a
              href="https://github.com/gomezopeyemi"
              target="_blank"
              rel="noopener noreferrer"
              className="pill-outline group min-w-[160px] justify-center"
            >
              <Github size={16} className="mr-2" />
              <span>View GitHub</span>
              <ExternalLink size={14} className="ml-2 opacity-50" />
            </a>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-white/10 mb-8" />

          {/* Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40">
            <p>© 2026 Gomez. Built with React + GSAP.</p>
            
            {/* Quote */}
            <p className="font-mono text-xs italic">
              "The future belongs to those who build it."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterSection;

import { useState, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, Dribbble, Twitter, Send, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/gomezopeyemi' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/gomezopeyemi' },
  { icon: Dribbble, label: 'Dribbble', href: 'https://dribbble.com/opeyemi-gomez' },
  { icon: Twitter, label: 'Twitter', href: 'https://twitter.com/gomezopeyemi' },
];

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-dark py-20 lg:py-28"
    >
      <div className="w-full px-6 lg:px-12">
        <div
          ref={contentRef}
          className="max-w-xl mx-auto text-center"
        >
          {/* Headline */}
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
            Stay in the <span className="text-lime">loop</span>
          </h2>

          {/* Body */}
          <p className="text-base text-white/60 mb-8 leading-relaxed">
            One email a month. Builds, lessons, and tools I'm exploring.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mb-10">
            <div className="relative flex items-center">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full px-5 py-4 pr-36 rounded-full bg-white/[0.05] border border-white/[0.1] text-white placeholder:text-white/40 focus:outline-none focus:border-lime/50 transition-colors"
                disabled={isSubmitted}
              />
              <button
                type="submit"
                disabled={isSubmitted}
                className={`absolute right-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 flex items-center gap-2 ${
                  isSubmitted
                    ? 'bg-lime/20 text-lime'
                    : 'bg-lime text-dark hover:bg-lime-light'
                }`}
              >
                {isSubmitted ? (
                  <>
                    <Check size={16} />
                    <span>Subscribed</span>
                  </>
                ) : (
                  <>
                    <span>Subscribe</span>
                    <Send size={14} />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-11 h-11 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-white/60 hover:text-lime hover:border-lime/30 hover:bg-lime/5 transition-all duration-300"
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;

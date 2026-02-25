import { useState, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    name: 'TaskFlow',
    description: 'A minimal task manager with keyboard-first design.',
    tags: ['React', 'Tailwind'],
    category: 'Product',
    color: '#B6FF2E',
  },
  {
    name: 'ClipSync',
    description: 'Cross-device clipboard sync with end-to-end encryption.',
    tags: ['Node', 'WebSockets'],
    category: 'Product',
    color: '#6B4CFF',
  },
  {
    name: 'UI Kit',
    description: 'An open-source component set for dashboards.',
    tags: ['TypeScript', 'Radix'],
    category: 'Open Source',
    color: '#B6FF2E',
  },
  {
    name: 'LaunchPad',
    description: 'A landing page system for early-stage startups.',
    tags: ['Next.js', 'MDX'],
    category: 'Experiment',
    color: '#6B4CFF',
  },
];

const filters = ['All', 'Product', 'Experiment', 'Open Source'];

const WorkSection = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      const cards = gridRef.current?.querySelectorAll('.project-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 80, scale: 0.98, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: gridRef.current,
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
      id="work"
      className="relative w-full bg-dark py-20 lg:py-32"
    >
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div
          ref={headerRef}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 lg:mb-14"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white">
            Selected <span className="text-lime">work</span>
          </h2>

          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-lime text-dark'
                    : 'bg-white/[0.05] text-white/70 hover:bg-white/[0.1] hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl"
        >
          {filteredProjects.map((project) => (
            <div
              key={project.name}
              className="project-card group relative rounded-3xl bg-white/[0.03] border border-white/[0.08] overflow-hidden transition-all duration-300 hover:scale-[1.01] hover:shadow-card-hover"
            >
              {/* Project Image Placeholder */}
              <div
                className="relative h-48 sm:h-56 lg:h-64 overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${project.color}15 0%, transparent 60%)`,
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="font-display font-bold text-4xl sm:text-5xl opacity-20"
                    style={{ color: project.color }}
                  >
                    {project.name[0]}
                  </span>
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <button className="p-3 rounded-full bg-white/10 text-white hover:bg-lime hover:text-dark transition-all duration-300">
                    <ExternalLink size={20} />
                  </button>
                  <button className="p-3 rounded-full bg-white/10 text-white hover:bg-lime hover:text-dark transition-all duration-300">
                    <Github size={20} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 lg:p-6">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="font-display font-semibold text-xl text-white group-hover:text-lime transition-colors">
                    {project.name}
                  </h3>
                  <span className="text-xs font-mono text-white/40 px-2 py-1 rounded-full bg-white/[0.05]">
                    {project.category}
                  </span>
                </div>
                
                <p className="text-sm text-white/60 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono text-white/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;

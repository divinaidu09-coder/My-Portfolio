import { useEffect, useState } from 'react';
import { CheckCircle2, ExternalLink, Layers, Maximize2, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  selectedTech: string | null;
  onSelectTech: (tech: string | null) => void;
}

interface TiltProjectCardProps {
  project: ProjectItem;
  selectedTech: string | null;
  onSelectTech: (tech: string | null) => void;
  onOpenDetail: (project: ProjectItem) => void;
}

function TiltProjectCard({
  project,
  selectedTech,
  onSelectTech,
  onOpenDetail,
}: TiltProjectCardProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 8, y: px * 8 });
  };

  return (
    <div
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setHovered(false);
        setTilt({ x: 0, y: 0 });
      }}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${
          hovered ? '-6px' : '0px'
        })`,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="animated-border-wrap h-full"
    >
      <article className="glass-card flex h-full flex-col overflow-hidden rounded-2xl border-0">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080810]">
          {!imageError ? (
            <img
              src={project.imageUrl}
              alt={project.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-950 via-[#0D1020] to-[#080810] p-6 text-center">
              <Layers className="h-9 w-9 text-[#22D3EE]" />
              <p className="font-display mt-3 text-sm font-semibold text-white">
                {project.title}
              </p>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080810] via-transparent to-transparent"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#22D3EE]">
                {project.number} · {project.category}
              </span>
              {project.status && (
                <span className="rounded-md border border-[#22D3EE]/45 bg-[#22D3EE]/12 px-2 py-0.5 font-mono-tech text-[11px] font-semibold text-cyan-200">
                  {project.status}
                </span>
              )}
            </div>

            <h3 className="font-display mt-2.5 text-xl font-bold tracking-tight text-white">
              {project.title}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-[#A855F7]">
              {project.subtitle}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#b4b9d4]">
              {project.description}
            </p>

            {/* Key features preview */}
            <ul className="mt-4 space-y-1.5 text-xs text-[#c7cbe3]">
              {project.features.slice(0, 4).map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22D3EE]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => {
                const isSelected = selectedTech === tech;
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => onSelectTech(isSelected ? null : tech)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'border-[#22D3EE] bg-[#7C3AED]/35 text-white'
                        : 'border-violet-400/25 bg-[#0D1020] text-violet-100 hover:border-[#A855F7]'
                    }`}
                  >
                    {tech}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-violet-400/15 pt-4">
            <button
              type="button"
              onClick={() => onOpenDetail(project)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-violet-400/30 bg-[#0D1020] px-3.5 py-2 text-xs font-semibold text-violet-100 hover:border-[#22D3EE] hover:bg-[#7C3AED]/15 transition-colors"
            >
              <Maximize2 className="h-3.5 w-3.5 text-[#22D3EE]" />
              <span>All Features ({project.features.length})</span>
            </button>

            {project.projectUrl && (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white purple-glow-btn"
              >
                <span>View Project</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

export function ProjectsSection({
  selectedTech,
  onSelectTech,
}: ProjectsSectionProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const visibleProjects = selectedTech
    ? PROJECTS.filter((project) =>
        project.technologies.some(
          (t) =>
            t.toLowerCase() === selectedTech.toLowerCase() ||
            (selectedTech === 'Retrieval-Augmented Generation (RAG)' &&
              t === 'LangChain') ||
            (selectedTech === 'Large Language Models (LLMs)' &&
              t === 'Groq Llama 3.3 70B'),
        ),
      )
    : PROJECTS;

  return (
    <section
      id="projects"
      className="relative z-20 mx-auto max-w-6xl px-6 py-16 md:py-24"
    >
      <Reveal>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-wider text-[#22D3EE]">
              FEATURED PROJECTS
            </p>
            <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              AI, Full-Stack &amp; Analytics Implementations
            </h2>
          </div>

          {selectedTech && (
            <button
              type="button"
              onClick={() => onSelectTech(null)}
              className="self-start md:self-auto rounded-lg border border-violet-400/30 bg-[#0D1020] px-3.5 py-2 text-xs font-medium text-violet-100 hover:border-[#22D3EE] transition-colors"
            >
              Show All Projects ({PROJECTS.length})
            </button>
          )}
        </div>
      </Reveal>

      {visibleProjects.length === 0 ? (
        <div className="mt-10 glass-card rounded-2xl p-8 text-center">
          <p className="text-base font-semibold text-white">
            No project directly tagged with &ldquo;{selectedTech}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => onSelectTech(null)}
            className="mt-4 rounded-xl px-5 py-2.5 text-xs font-semibold text-white purple-glow-btn"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08} className="flex">
              <TiltProjectCard
                project={project}
                selectedTech={selectedTech}
                onSelectTech={onSelectTech}
                onOpenDetail={setActiveProject}
              />
            </Reveal>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close project details"
              onClick={() => setActiveProject(null)}
              className="absolute right-5 top-5 rounded-lg border border-violet-400/25 bg-[#0D1020] p-2 text-violet-100 hover:border-[#22D3EE] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="overflow-hidden rounded-xl border border-violet-400/20 bg-[#080810]">
              <img
                src={activeProject.imageUrl}
                alt={activeProject.imageAlt}
                referrerPolicy="no-referrer"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
              <span className="font-semibold text-[#22D3EE]">
                {activeProject.number} · {activeProject.category}
              </span>
              {activeProject.status && (
                <span className="rounded-md border border-[#22D3EE]/45 bg-[#22D3EE]/12 px-2 py-0.5 font-mono-tech text-[11px] font-semibold text-cyan-200">
                  {activeProject.status}
                </span>
              )}
            </div>

            <h3
              id="project-detail-title"
              className="font-display mt-2 text-2xl font-bold text-white"
            >
              {activeProject.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#A855F7]">
              {activeProject.subtitle}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#e6e8f5]">
              {activeProject.description}
            </p>

            <div className="mt-6">
              <h4 className="font-display text-sm font-semibold text-violet-200">
                KEY FEATURES
              </h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2 text-sm text-[#b4b9d4]">
                {activeProject.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {activeProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-violet-400/25 bg-[#0D1020] px-3 py-1.5 text-xs font-medium text-violet-100"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import { BrainCircuit, Code2, Database, Sparkles, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface SkillsSectionProps {
  selectedTech: string | null;
  onSelectTech: (tech: string | null) => void;
}

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  databases: Database,
  ai: BrainCircuit,
  tools: Wrench,
  'ai-tools': Sparkles,
};

export function SkillsSection({ selectedTech, onSelectTech }: SkillsSectionProps) {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const matchingProjects = selectedTech
    ? PROJECTS.filter((p) =>
        p.technologies.some(
          (t) =>
            t.toLowerCase() === selectedTech.toLowerCase() ||
            (selectedTech === 'Retrieval-Augmented Generation (RAG)' &&
              t === 'LangChain') ||
            (selectedTech === 'Large Language Models (LLMs)' &&
              t === 'Groq Llama 3.3 70B'),
        ),
      )
    : [];

  return (
    <section
      id="skills"
      className="relative z-20 mx-auto max-w-6xl px-6 py-16 md:py-24"
    >
      <Reveal>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-wider text-[#22D3EE]">
              TECHNICAL SKILLS
            </p>
            <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Technologies &amp; AI Capabilities
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#b4b9d4]">
            Click any skill badge to inspect or filter related academic projects.
          </p>
        </div>
      </Reveal>

      {selectedTech && (
        <div className="mt-6 glass-card rounded-xl px-5 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-[#22D3EE]/45">
          <div className="text-sm text-[#e6e8f5]">
            <span className="font-semibold text-white">{selectedTech}</span>
            <span className="mx-2 text-[#8b90b8]" aria-hidden="true">
              ·
            </span>
            <span className="text-[#b4b9d4]">
              {matchingProjects.length > 0
                ? `Used in ${matchingProjects.map((p) => p.title).join(' & ')}`
                : 'Part of verified technical skill set'}
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            {matchingProjects.length > 0 && (
              <button
                type="button"
                onClick={scrollToProjects}
                className="text-xs font-semibold text-[#22D3EE] hover:text-cyan-200 transition-colors"
              >
                Jump to Projects
              </button>
            )}
            <button
              type="button"
              onClick={() => onSelectTech(null)}
              className="rounded-lg border border-violet-400/25 px-3 py-1.5 text-xs font-medium text-violet-200 hover:bg-violet-500/15 transition-colors"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category, idx) => {
          const Icon = CATEGORY_ICONS[category.id] ?? Code2;
          return (
            <Reveal
              key={category.id}
              delay={idx * 0.05}
              className={category.id === 'ai' ? 'md:col-span-2 lg:col-span-2' : ''}
            >
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${category.gradientClass} opacity-65 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div>
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${category.gradientClass} p-[1px]`}
                    >
                      <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#0D1020] text-[#22D3EE]">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="font-display text-sm font-bold tracking-wide text-white">
                      {category.title}
                    </h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => {
                      const isSelected =
                        selectedTech?.toLowerCase() === skill.toLowerCase();
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => onSelectTech(isSelected ? null : skill)}
                          aria-pressed={isSelected}
                          className={`rounded-lg border px-3 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                            isSelected
                              ? 'border-[#22D3EE] bg-[#7C3AED]/35 text-white shadow-[0_0_16px_rgba(34,211,238,0.35)]'
                              : 'border-violet-400/20 bg-[#080810]/90 text-violet-100 hover:border-[#A855F7] hover:bg-[#7C3AED]/15'
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

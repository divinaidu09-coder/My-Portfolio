import {
  Brain,
  CheckSquare,
  ClipboardCheck,
  Clock,
  Eye,
  FileText,
  Globe,
  Lightbulb,
  MessageSquare,
  RefreshCw,
  Users,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { LANGUAGES, STRENGTHS } from '../data/portfolioData';
import { Reveal } from './Reveal';

const STRENGTH_ICONS = [
  Brain,
  Lightbulb,
  Users,
  MessageSquare,
  RefreshCw,
  Clock,
  Zap,
  Users,
  CheckSquare,
  FileText,
  ClipboardCheck,
  Eye,
];

export function StrengthsSection() {
  return (
    <section
      id="strengths"
      className="relative z-20 mx-auto max-w-6xl px-6 py-16 md:py-24"
    >
      <Reveal>
        <div>
          <p className="text-sm font-semibold tracking-wider text-[#22D3EE]">
            PROFESSIONAL STRENGTHS
          </p>
          <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What I Bring to the Team
          </h2>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {STRENGTHS.map((strength, idx) => {
          const Icon = STRENGTH_ICONS[idx % STRENGTH_ICONS.length];
          return (
            <Reveal key={strength} delay={idx * 0.03}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card group flex items-center gap-3.5 rounded-xl p-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-violet-400/25 bg-[#7C3AED]/15 text-[#22D3EE] transition-colors group-hover:border-[#22D3EE]/55">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-white">
                  {strength}
                </span>
              </motion.div>
            </Reveal>
          );
        })}
      </div>

      {/* Languages */}
      <Reveal delay={0.14}>
        <div className="mt-10 glass-card rounded-2xl p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3EE]/30 bg-[#22D3EE]/12 text-[#22D3EE]">
              <Globe className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold tracking-wide text-white">
                LANGUAGES
              </h3>
              <p className="text-xs text-[#b4b9d4]">
                Fluent communication across diverse teams
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {LANGUAGES.map((lang) => (
              <span
                key={lang}
                className="rounded-lg border border-violet-400/30 bg-[#0D1020] px-4 py-2 text-xs font-semibold text-violet-100"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

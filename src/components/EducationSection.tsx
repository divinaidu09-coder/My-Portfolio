import { Calendar, GraduationCap, MapPin, School } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative z-20 mx-auto max-w-6xl px-6 py-16 md:py-24"
    >
      <Reveal>
        <div>
          <p className="text-sm font-semibold tracking-wider text-[#22D3EE]">
            EDUCATION
          </p>
          <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Academic Timeline
          </h2>
        </div>
      </Reveal>

      <div className="relative mt-12 pl-8 sm:pl-10">
        <div
          aria-hidden="true"
          className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-[#7C3AED] via-[#3B82F6]/65 to-[#22D3EE]/25 sm:left-4"
        />

        <div className="space-y-8">
          {EDUCATION.map((entry, idx) => {
            const Icon = idx === 0 ? GraduationCap : School;
            return (
              <Reveal key={entry.id} delay={idx * 0.08}>
                <div className="relative">
                  <motion.span
                    initial={{ scale: 0.4, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.35, delay: idx * 0.1 }}
                    aria-hidden="true"
                    className="absolute -left-[25px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-[#A855F7] bg-[#080810] shadow-[0_0_20px_rgba(124,58,237,0.9)] sm:-left-[31px]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#22D3EE] animate-pulse" />
                  </motion.span>

                  <motion.article
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="glass-card rounded-2xl p-6 sm:p-7"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-gradient-to-br from-[#7C3AED]/20 to-[#3B82F6]/15 text-[#A855F7]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                            {entry.institution}
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-violet-200">
                            {entry.degreeOrQualification}
                          </p>
                          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#b4b9d4]">
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-[#22D3EE]" />
                              <span>{entry.duration}</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5 text-[#A855F7]" />
                              <span>{entry.location}</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="self-start rounded-xl border border-violet-400/30 bg-[#0D1020] px-4 py-2.5 text-left sm:text-right shrink-0">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-[#22D3EE]">
                          {entry.scoreLabel}
                        </p>
                        <p className="font-display mt-0.5 text-xl font-bold text-white font-mono-tech tabular-nums">
                          {entry.scoreValue}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

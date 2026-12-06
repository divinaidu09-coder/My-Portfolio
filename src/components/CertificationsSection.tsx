import { Award, BadgeCheck, Calendar, ExternalLink, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative z-20 mx-auto max-w-6xl px-6 py-16 md:py-24"
    >
      <Reveal>
        <div>
          <p className="text-sm font-semibold tracking-wider text-[#22D3EE]">
            CERTIFICATIONS
          </p>
          <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Continuous Learning &amp; Credentials
          </h2>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((cert, idx) => {
          const Icon = idx % 2 === 0 ? Award : Trophy;
          return (
            <Reveal key={cert.id} delay={idx * 0.06} className="flex">
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl p-6"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#7C3AED] via-[#3B82F6] to-[#22D3EE] opacity-65 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-gradient-to-br from-[#7C3AED]/20 to-[#22D3EE]/15 text-[#22D3EE] shadow-[0_0_18px_rgba(124,58,237,0.22)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono-tech text-xs font-semibold text-[#A855F7]">
                      {cert.number}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-lg font-bold leading-snug text-white">
                    {cert.title}
                  </h3>

                  <p className="mt-2.5 flex items-center gap-1.5 text-sm font-medium text-violet-200">
                    <BadgeCheck className="h-4 w-4 shrink-0 text-[#22D3EE]" />
                    <span>{cert.provider}</span>
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-violet-400/15 pt-4 text-xs text-[#b4b9d4]">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech tabular-nums">
                    <Calendar className="h-3.5 w-3.5 text-[#A855F7]" />
                    <span>{cert.date}</span>
                  </span>

                  {cert.certificateUrl && (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#22D3EE] hover:text-cyan-200 transition-colors"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

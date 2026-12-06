import { useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  Terminal,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative z-20 mx-auto max-w-6xl px-6 py-16 md:py-24"
    >
      <Reveal>
        <div className="animated-border-wrap">
          <div className="glass-card relative overflow-hidden rounded-2xl border-0 p-8 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full opacity-35 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(124, 58, 237, 0.5) 0%, rgba(59, 130, 246, 0.25) 55%, transparent 75%)',
              }}
            />

            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-sm font-semibold tracking-wider text-[#22D3EE]">
                  CONTACT
                </p>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Let&apos;s Build Something Intelligent Together.
                </h2>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#b4b9d4]">
                  Open to AI Engineer Internships, Machine Learning research
                  projects, and full-stack AI development collaborations. Reach
                  out directly via email or connect on my profiles.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white purple-glow-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email Divya Sree</span>
                  </motion.a>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-xl border border-violet-400/30 bg-[#0D1020] px-5 py-3.5 text-sm font-semibold text-violet-100 hover:border-[#22D3EE] transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#22D3EE]" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#A855F7]" />
                        <span>{PROFILE.email}</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-5">
                <motion.a
                  whileHover={{ y: -3 }}
                  href={`mailto:${PROFILE.email}`}
                  className="glass-card flex items-center gap-3 rounded-xl p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-400/30 bg-[#7C3AED]/15 text-[#A855F7]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#9da3c9]">Email</p>
                    <p className="truncate text-sm font-semibold text-white">
                      {PROFILE.email}
                    </p>
                  </div>
                </motion.a>

                <motion.a
                  whileHover={{ y: -3 }}
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card group flex items-center justify-between rounded-xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-[#22D3EE]/12 text-[#22D3EE]">
                      <Globe className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-[#9da3c9]">LinkedIn</p>
                      <p className="text-sm font-semibold text-white">Profile</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#8b90b8] group-hover:text-[#22D3EE] transition-colors" />
                </motion.a>

                <motion.a
                  whileHover={{ y: -3 }}
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card group flex items-center justify-between rounded-xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-400/30 bg-[#7C3AED]/15 text-[#A855F7]">
                      <Code2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-[#9da3c9]">GitHub</p>
                      <p className="text-sm font-semibold text-white">
                        divinaidu09-coder
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#8b90b8] group-hover:text-[#A855F7] transition-colors" />
                </motion.a>

                <motion.a
                  whileHover={{ y: -3 }}
                  href={PROFILE.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card group flex items-center justify-between rounded-xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-[#22D3EE]/12 text-[#22D3EE]">
                      <Terminal className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-[#9da3c9]">LeetCode</p>
                      <p className="text-sm font-semibold text-white">
                        divyananduri
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#8b90b8] group-hover:text-[#22D3EE] transition-colors" />
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

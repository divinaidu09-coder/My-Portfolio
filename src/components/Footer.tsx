import { ArrowUp, Code2, Globe, Mail, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-20 border-t border-violet-400/15 bg-[#080810]/90 py-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-display text-base font-bold tracking-tight text-white">
              {PROFILE.fullName}
            </p>
            <p className="mt-1 text-xs font-medium text-[#22D3EE]">
              {PROFILE.careerGoal}
            </p>
            <p className="mt-1 text-xs text-[#b4b9d4]">
              {PROFILE.degree} · {PROFILE.university}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-[#0D1020] text-[#A855F7] hover:border-[#A855F7] hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-[#0D1020] text-[#22D3EE] hover:border-[#22D3EE] hover:text-white transition-colors"
            >
              <Globe className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-[#0D1020] text-[#A855F7] hover:border-[#A855F7] hover:text-white transition-colors"
            >
              <Code2 className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-[#0D1020] text-[#22D3EE] hover:border-[#22D3EE] hover:text-white transition-colors"
            >
              <Terminal className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="ml-2 inline-flex items-center gap-1.5 rounded-xl border border-violet-400/30 bg-[#0D1020] px-3.5 py-2.5 text-xs font-semibold text-violet-100 hover:border-[#22D3EE] transition-colors"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#22D3EE]" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-violet-400/12 pt-6 text-center text-xs text-[#8b90b8] sm:text-left">
          &copy; 2026 Nanduri Eka Divya Sree. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

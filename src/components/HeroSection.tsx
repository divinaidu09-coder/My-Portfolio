import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BrainCircuit,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Globe,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const roles = PROFILE.typingRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [monogramTilt, setMonogramTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const currentRole = roles[roleIndex];

    if (prefersReducedMotion) {
      setCharCount(currentRole.length);
      return;
    }

    let delay = isDeleting ? 38 : 68;
    if (!isDeleting && charCount === currentRole.length) {
      delay = 1850;
    } else if (isDeleting && charCount === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < currentRole.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === currentRole.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, roleIndex, roles]);

  const typedRole = roles[roleIndex].slice(0, charCount);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 18, y: ny * 14 });
  };

  const handleMonogramMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setMonogramTilt({ x: -py * 13, y: px * 13 });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      onPointerMove={handleHeroPointerMove}
      className="ai-grid-bg relative z-20 flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-28 pb-12"
    >
      {/* Parallax atmospheric gradient orbs */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${parallax.x * -1}px, ${parallax.y * -1}px, 0)`,
          transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          className="absolute left-1/4 top-16 h-[440px] w-[440px] rounded-full opacity-35 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(124, 58, 237, 0.48) 0%, transparent 72%)',
          }}
        />
        <div
          className="absolute right-1/6 bottom-12 h-[400px] w-[400px] rounded-full opacity-28 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(59, 130, 246, 0.38) 0%, rgba(34, 211, 238, 0.25) 45%, transparent 74%)',
          }}
        />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p className="text-sm font-semibold tracking-widest text-[#22D3EE]">
            {PROFILE.greeting}
          </p>

          <h1
            className="font-display mt-2 font-extrabold tracking-tight bg-gradient-to-r from-white via-violet-100 to-[#A855F7] bg-clip-text text-transparent"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.65rem)', lineHeight: 1.07 }}
          >
            {PROFILE.fullName}
          </h1>

          <p className="mt-4 text-lg font-semibold text-white">
            {PROFILE.roleLine1}
          </p>
          <p className="mt-1 text-sm font-medium text-[#b4b9d4] sm:text-base">
            {PROFILE.roleLine2}
          </p>

          {/* Animated Typing Text */}
          <div className="mt-4 flex min-h-[2.25rem] items-center gap-2.5 text-base sm:text-lg">
            <span className="text-sm font-medium text-[#8b90b8]">Focus:</span>
            <span className="font-display font-bold bg-gradient-to-r from-[#A855F7] via-[#3B82F6] to-[#22D3EE] bg-clip-text text-transparent">
              {typedRole}
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-[1.1em] w-[2px] align-middle bg-[#22D3EE] animate-pulse"
              />
            </span>
          </div>

          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#b4b9d4]">
            {PROFILE.heroIntro}
          </p>

          {/* Floating technology labels */}
          <div
            aria-label="Core AI technologies"
            className="mt-6 flex flex-wrap items-center gap-2.5"
          >
            {PROFILE.floatingTech.map((tech, idx) => (
              <span
                key={tech}
                style={{ animationDelay: `${idx * 0.35}s` }}
                className="animate-float-slow inline-flex items-center rounded-lg border border-[#A855F7]/30 bg-[#0D1020]/85 px-3 py-1.5 text-xs font-medium text-violet-100 shadow-[0_0_16px_rgba(124,58,237,0.18)] backdrop-blur-md whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => scrollToSection('projects')}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white purple-glow-btn whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={PROFILE.resumePath}
              download={PROFILE.resumeDownloadName}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#22D3EE]/45 bg-[#0D1020]/90 px-6 py-3.5 text-sm font-semibold text-cyan-100 backdrop-blur-md transition-colors hover:border-[#22D3EE] hover:bg-cyan-500/15 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <Download className="h-4 w-4 text-[#22D3EE]" />
              <span>Download Resume</span>
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#A855F7]/35 bg-[#0D1020]/90 px-6 py-3.5 text-sm font-semibold text-violet-100 backdrop-blur-md transition-colors hover:border-[#A855F7] hover:bg-violet-500/15 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              <Mail className="h-4 w-4 text-[#A855F7]" />
              <span>Contact Me</span>
            </motion.button>
          </div>

          {/* Verified Social Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <motion.a
              whileHover={{ y: -2 }}
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center gap-2 rounded-xl border border-violet-400/25 bg-[#0D1020]/85 px-3.5 py-2.5 text-xs font-medium text-white hover:border-[#3B82F6] transition-colors"
            >
              <Globe className="h-4 w-4 text-[#22D3EE]" />
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3 text-[#8b90b8]" />
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center gap-2 rounded-xl border border-violet-400/25 bg-[#0D1020]/85 px-3.5 py-2.5 text-xs font-medium text-white hover:border-[#A855F7] transition-colors"
            >
              <Code2 className="h-4 w-4 text-[#A855F7]" />
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3 text-[#8b90b8]" />
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              href={PROFILE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Profile"
              className="inline-flex items-center gap-2 rounded-xl border border-violet-400/25 bg-[#0D1020]/85 px-3.5 py-2.5 text-xs font-medium text-white hover:border-[#22D3EE] transition-colors"
            >
              <Terminal className="h-4 w-4 text-[#22D3EE]" />
              <span>LeetCode</span>
              <ExternalLink className="h-3 w-3 text-[#8b90b8]" />
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Nanduri Eka Divya Sree"
              className="inline-flex items-center gap-2 rounded-xl border border-violet-400/25 bg-[#0D1020]/85 px-3.5 py-2.5 text-xs font-medium text-white hover:border-[#7C3AED] transition-colors"
            >
              <Mail className="h-4 w-4 text-[#A855F7]" />
              <span>Email</span>
            </motion.a>
          </div>
        </motion.div>

        {/* Right Column: Animated Circular DS Monogram + Floating AI Icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div
            className="animated-border-wrap mx-auto max-w-md lg:max-w-none"
            onPointerMove={handleMonogramMove}
            onPointerLeave={() => setMonogramTilt({ x: 0, y: 0 })}
            style={{
              transform: `perspective(1000px) rotateX(${monogramTilt.x}deg) rotateY(${monogramTilt.y}deg) translate3d(${parallax.x * 0.4}px, ${parallax.y * 0.4}px, 0)`,
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className="glass-card relative flex min-h-[395px] flex-col items-center justify-center overflow-hidden rounded-2xl border-0 p-8">
              {/* Pulsing purple & blue AI core glow */}
              <div
                aria-hidden="true"
                className="animate-neural-pulse pointer-events-none absolute h-72 w-72 rounded-full blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(124, 58, 237, 0.45) 0%, rgba(59, 130, 246, 0.25) 45%, rgba(34, 211, 238, 0.14) 65%, transparent 80%)',
                }}
              />

              {/* Floating AI technology icons around the circular DS monogram */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6"
              >
                <div className="animate-float-slow absolute left-2 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#A855F7]/35 bg-[#0D1020]/90 text-[#A855F7] shadow-[0_0_18px_rgba(168,85,247,0.3)]">
                  <BrainCircuit className="h-5 w-5" />
                </div>
                <div
                  style={{ animationDelay: '0.8s' }}
                  className="animate-float-slow absolute right-2 top-6 flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#0D1020]/90 text-[#22D3EE] shadow-[0_0_18px_rgba(34,211,238,0.28)]"
                >
                  <Sparkles className="h-5 w-5" />
                </div>
                <div
                  style={{ animationDelay: '1.4s' }}
                  className="animate-float-slow absolute bottom-12 left-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B82F6]/35 bg-[#0D1020]/90 text-[#3B82F6] shadow-[0_0_18px_rgba(59,130,246,0.28)]"
                >
                  <Cpu className="h-5 w-5" />
                </div>
                <div
                  style={{ animationDelay: '2s' }}
                  className="animate-float-slow absolute bottom-10 right-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#7C3AED]/35 bg-[#0D1020]/90 text-violet-300 shadow-[0_0_18px_rgba(124,58,237,0.3)]"
                >
                  <Database className="h-5 w-5" />
                </div>
              </div>

              {/* Circular DS Monogram with Glowing Purple and Blue Rings */}
              <div
                aria-hidden="true"
                className="relative flex h-60 w-60 items-center justify-center"
              >
                <div className="animate-orbit-slow absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-tr from-[#7C3AED]/55 via-[#3B82F6]/45 to-[#22D3EE]/55 p-[1.5px] [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]">
                  <span className="sr-only">Outer orbital ring</span>
                </div>

                <div className="animate-orbit-slow absolute inset-0 rounded-full border border-[#A855F7]/40">
                  <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#22D3EE] shadow-[0_0_14px_#22D3EE]" />
                  <span className="absolute bottom-5 right-5 h-2.5 w-2.5 rounded-full bg-[#A855F7] shadow-[0_0_12px_#A855F7]" />
                </div>

                <div className="animate-orbit-reverse absolute inset-5 rounded-full border border-dashed border-[#3B82F6]/45">
                  <span className="absolute top-1/2 -left-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#3B82F6] shadow-[0_0_14px_#3B82F6]" />
                </div>

                {/* Inner glowing circular emblem */}
                <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-violet-300/40 bg-gradient-to-br from-[#0D1020] via-[#080810] to-[#13102a] shadow-[0_0_50px_rgba(124,58,237,0.55),0_0_24px_rgba(59,130,246,0.35)]">
                  <span className="font-display text-5xl font-extrabold tracking-tight bg-gradient-to-br from-white via-[#A855F7] to-[#22D3EE] bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(168,85,247,0.75)]">
                    {PROFILE.monogram}
                  </span>
                </div>
              </div>

              <div className="relative z-10 mt-6 text-center">
                <p className="font-display text-base font-bold text-white">
                  {PROFILE.fullName}
                </p>
                <p className="mt-1 text-xs text-[#b4b9d4]">
                  {PROFILE.degreeShort} · {PROFILE.university} · {PROFILE.graduationYear}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="mt-12 flex justify-center">
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          aria-label="Scroll down to About section"
          className="inline-flex flex-col items-center gap-1.5 text-xs font-medium text-[#9da3c9] hover:text-white transition-colors"
        >
          <span>Scroll Down</span>
          <ChevronDown className="h-4 w-4 text-[#22D3EE] animate-bounce" />
        </button>
      </div>
    </section>
  );
}

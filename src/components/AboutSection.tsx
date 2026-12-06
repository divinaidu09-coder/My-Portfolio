import { useEffect, useRef, useState } from 'react';
import { Award, Building2, Calendar, GraduationCap } from 'lucide-react';
import { useInView } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

function AnimatedInt({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    const start = Math.max(0, target - 12);
    let current = start;
    setValue(current);
    const timer = window.setInterval(() => {
      current += 1;
      setValue(current);
      if (current >= target) window.clearInterval(timer);
    }, 35);

    return () => window.clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="font-mono-tech tabular-nums">
      {value}
    </span>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-20 mx-auto max-w-6xl px-6 py-16 md:py-24"
    >
      <Reveal>
        <div>
          <p className="text-sm font-semibold tracking-wider text-[#22D3EE]">
            ABOUT ME
          </p>
          <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Driven by Curiosity &amp; Intelligent Engineering
          </h2>
        </div>
      </Reveal>

      <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
        <Reveal delay={0.05} className="lg:col-span-6 flex">
          <div className="glass-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
            <p className="text-[15px] leading-relaxed text-[#e6e8f5]">
              {PROFILE.aboutIntro}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#A855F7]/20 pt-5 text-xs text-[#b4b9d4]">
              <span>AI Engineering</span>
              <span aria-hidden="true">·</span>
              <span>Machine Learning</span>
              <span aria-hidden="true">·</span>
              <span>Generative AI</span>
              <span aria-hidden="true">·</span>
              <span>Software Development</span>
            </div>
          </div>
        </Reveal>

        {/* 4 Info Cards: Degree, University, Graduation, CGPA */}
        <Reveal delay={0.1} className="lg:col-span-6 flex">
          <div className="grid w-full gap-4 sm:grid-cols-2">
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-[#A855F7]">
                <GraduationCap className="h-4 w-4 text-[#22D3EE]" />
                <span>Degree</span>
              </div>
              <p className="font-display mt-2.5 text-lg font-bold text-white">
                {PROFILE.degreeShort}
              </p>
              <p className="mt-1 text-xs text-[#b4b9d4]">
                Artificial Intelligence &amp; Machine Learning
              </p>
            </div>

            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-[#A855F7]">
                <Building2 className="h-4 w-4 text-[#22D3EE]" />
                <span>University</span>
              </div>
              <p className="font-display mt-2.5 text-lg font-bold text-white">
                {PROFILE.university}
              </p>
              <p className="mt-1 text-xs text-[#b4b9d4]">Vadodara, Gujarat</p>
            </div>

            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-[#A855F7]">
                <Calendar className="h-4 w-4 text-[#22D3EE]" />
                <span>Graduation</span>
              </div>
              <p className="font-display mt-2.5 text-2xl font-extrabold text-white">
                <AnimatedInt target={2027} />
              </p>
              <p className="mt-1 text-xs text-[#b4b9d4]">
                September 2023 – May 2027
              </p>
            </div>

            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-[#A855F7]">
                <Award className="h-4 w-4 text-[#22D3EE]" />
                <span>CGPA</span>
              </div>
              <p className="font-display mt-2.5 text-2xl font-extrabold text-white font-mono-tech tabular-nums">
                {PROFILE.cgpa}
              </p>
              <p className="mt-1 text-xs text-[#b4b9d4]">
                B.Tech Academic Standing
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

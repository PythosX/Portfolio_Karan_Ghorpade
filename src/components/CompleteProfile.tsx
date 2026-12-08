'use client';

import { FEATURED_PROJECTS, KARAN_PROFILE } from '@/data/karan';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export function CompleteProfile() {
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);
      setIstTime(formatted);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="complete-profile"
      className="relative min-h-screen w-full overflow-hidden bg-[#070709] text-neutral-100 selection:bg-red-500/30 selection:text-red-200"
    >
      {/* Subtle dark crimson ambient glow matching avatar */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[480px] w-[680px] -translate-x-1/2 rounded-full bg-red-600/10 blur-[140px]" />
        <div className="absolute right-0 bottom-0 h-[360px] w-[480px] rounded-full bg-red-900/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-10 md:px-10 md:py-14">
        {/* Top bar (metawka.xyz style) */}
        <header className="mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 text-xs tracking-wider text-neutral-400 uppercase">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2 w-2 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />
            <span className="font-semibold text-neutral-200">
              {KARAN_PROFILE.username}.dev
            </span>
          </div>

          <div className="flex items-center gap-5">
            <span className="hidden font-mono sm:inline">
              MUMBAI, IN • {istTime || '--:--:--'} IST (UTC+5:30)
            </span>
            <button
              onClick={scrollToTop}
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-neutral-200 transition-colors hover:border-red-500/40 hover:bg-red-500/10"
            >
              <ArrowUp className="h-3.5 w-3.5 text-red-400" />
              Back to top
            </button>
          </div>
        </header>

        {/* Hero / Identity Block (no music block) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1.35fr_0.85fr]"
        >
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-500/25 bg-red-500/10 px-3.5 py-1 text-xs font-medium text-red-300">
              <Sparkles className="h-3.5 w-3.5 text-red-400" />
              {KARAN_PROFILE.role}
            </div>

            <div className="flex items-center gap-3">
              <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl">
                {KARAN_PROFILE.shortName}
                <span className="text-red-500">.</span>
              </h1>
            </div>

            <p className="text-sm font-medium tracking-wide text-neutral-400">
              {KARAN_PROFILE.name} •{' '}
              <span className="text-red-400">@{KARAN_PROFILE.username}</span>
            </p>

            <p className="max-w-xl text-base leading-relaxed text-neutral-300">
              {KARAN_PROFILE.bio}
            </p>

            {/* Coding Languages */}
            <div className="space-y-2.5 pt-1">
              <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-neutral-500 uppercase">
                <Code2 className="h-3.5 w-3.5 text-red-400" />
                Coding Languages
              </p>
              <div className="flex flex-wrap gap-2">
                {KARAN_PROFILE.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-neutral-200 transition-colors hover:border-red-500/40"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Social & Contact Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={KARAN_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-neutral-100 transition-all hover:border-red-500/50 hover:bg-red-500/10"
              >
                <Github className="h-4 w-4 text-red-400" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
              </a>
              <a
                href={KARAN_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-neutral-100 transition-all hover:border-red-500/50 hover:bg-red-500/10"
              >
                <Linkedin className="h-4 w-4 text-red-400" />
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
              </a>
              <a
                href={`mailto:${KARAN_PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-neutral-100 transition-all hover:border-red-500/50 hover:bg-red-500/10"
              >
                <Mail className="h-4 w-4 text-red-400" />
                Email
              </a>
            </div>
          </div>

          {/* Right Circular Avatar (metawka.xyz style) */}
          <div className="flex justify-center md:justify-end">
            <div className="relative h-60 w-60 sm:h-72 sm:w-72">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-red-600/35 via-red-500/10 to-transparent blur-2xl" />
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-red-500/40 bg-[#0d0d11] shadow-[0_0_50px_rgba(239,68,68,0.2)]">
                <Image
                  src={KARAN_PROFILE.avatar}
                  alt={KARAN_PROFILE.name}
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Education Section */}
        <div className="mt-20">
          <div className="mb-6 flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 text-red-500" />
            <h3 className="text-xl font-bold tracking-tight text-white">
              Education
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {KARAN_PROFILE.education.map((edu) => (
              <div
                key={edu.institution}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-red-500/30"
              >
                <span className="font-mono text-xs font-medium text-red-400">
                  {edu.period}
                </span>
                <h4 className="mt-2 text-base font-semibold text-white">
                  {edu.institution}
                </h4>
                <p className="mt-1 text-sm text-neutral-300">{edu.degree}</p>
                <p className="mt-2 text-xs text-neutral-500">{edu.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Projects (Priority Order) */}
        <div className="mt-20">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-widest text-red-400 uppercase">
                Selected Work
              </p>
              <h3 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Featured Projects
              </h3>
            </div>
            <a
              href={KARAN_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-neutral-400 transition-colors hover:text-white"
            >
              All repositories →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {FEATURED_PROJECTS.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-red-500/40 hover:bg-white/[0.05]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-red-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-neutral-400">
                      {project.category}
                    </span>
                  </div>

                  <h4 className="mt-3 text-lg font-bold text-white transition-colors group-hover:text-red-300">
                    {project.title}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[11px] text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 border-t border-white/10 pt-3 text-xs font-medium">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-neutral-300 transition-colors hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-red-400 transition-colors hover:text-red-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Contact & Footer */}
        <footer className="mt-20 border-t border-white/10 pt-8 pb-4">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-1.5 text-sm text-neutral-400">
              <p className="font-semibold text-white">{KARAN_PROFILE.name}</p>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-red-400" />
                {KARAN_PROFILE.location}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-red-400" />
                {KARAN_PROFILE.phone}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400">
              <a
                href={`mailto:${KARAN_PROFILE.email}`}
                className="hover:text-white"
              >
                {KARAN_PROFILE.email}
              </a>
              <span>•</span>
              <a
                href={KARAN_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                GitHub
              </a>
              <span>•</span>
              <a
                href={KARAN_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}

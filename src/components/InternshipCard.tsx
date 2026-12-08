'use client';

import { KARAN_PROFILE } from '@/data/karan';
import { motion } from 'framer-motion';
import { CalendarDays, Code2, Globe } from 'lucide-react';

const InternshipCard = () => {
  const openMail = () => {
    window.open(`mailto:${KARAN_PROFILE.email}`, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-accent mx-auto mt-8 w-full max-w-4xl rounded-3xl px-6 py-8 font-sans sm:px-10 md:px-16 md:py-12"
    >
      {/* Header */}
      <div className="mb-6 flex flex-col items-center sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-neutral-950 h-16 w-16 overflow-hidden rounded-full shadow-md">
            <img
              src={KARAN_PROFILE.avatar}
              alt={KARAN_PROFILE.name}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div>
            <h2 className="text-foreground text-2xl font-semibold">
              {KARAN_PROFILE.name}
            </h2>
            <p className="text-muted-foreground text-sm">
              {KARAN_PROFILE.role} (@{KARAN_PROFILE.username})
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 sm:mt-0">
          <span className="flex items-center gap-1 rounded-full border border-green-500 px-3 py-0.5 text-sm font-medium text-green-500">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
            </span>
            Open to Collaborate
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex items-start gap-3">
          <CalendarDays className="mt-1 h-5 w-5 text-blue-500" />
          <div>
            <p className="text-foreground text-sm font-medium">Education</p>
            <p className="text-muted-foreground text-sm">
              B.Tech Computer Engineering (2026 – 2030)
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Globe className="mt-1 h-5 w-5 text-green-500" />
          <div>
            <p className="text-foreground text-sm font-medium">Location</p>
            <p className="text-muted-foreground text-sm">
              {KARAN_PROFILE.location}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 sm:col-span-2">
          <Code2 className="mt-1 h-5 w-5 text-purple-500" />
          <div className="w-full">
            <p className="text-foreground text-sm font-medium">Core Stack</p>
            <p className="text-muted-foreground text-sm">
              HTML, CSS, JavaScript, Python, Next.js, TypeScript, Gemini API, AI Agents
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 flex justify-center">
        <button
          onClick={openMail}
          className="cursor-pointer rounded-full bg-black px-6 py-3 font-semibold text-white transition-colors duration-300 hover:bg-zinc-800"
        >
          Contact Me
        </button>
      </div>
    </motion.div>
  );
};

export default InternshipCard;

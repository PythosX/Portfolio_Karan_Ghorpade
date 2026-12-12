'use client';

import Chat from '@/components/chat/chat';
import { CompleteProfile } from '@/components/CompleteProfile';
import FluidCursor from '@/components/FluidCursor';
import { Button } from '@/components/ui/button';
import WelcomeModal from '@/components/welcome-modal';
import { KARAN_PROFILE } from '@/data/karan';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  Laugh,
  Layers,
  PartyPopper,
  UserRoundSearch,
} from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

/* ---------- quick-question data ---------- */
const questions = {
  Me: 'Who are you? I want to know more about you.',
  Projects: 'What are your projects? What are you working on right now?',
  Skills: 'What are your skills? Give me a list of your soft and hard skills.',
  Fun: 'What’s the craziest thing you’ve ever done? What are your hobbies?',
  Contact: 'How can I contact you?',
} as const;

const questionConfig = [
  { key: 'Me', color: '#329696', icon: Laugh },
  { key: 'Projects', color: '#3E9858', icon: BriefcaseBusiness },
  { key: 'Skills', color: '#856ED9', icon: Layers },
  { key: 'Fun', color: '#B95F9D', icon: PartyPopper },
  { key: 'Contact', color: '#C19433', icon: UserRoundSearch },
] as const;

/* ---------- component ---------- */
export default function Home() {
  const [input, setInput] = useState('');
  const [query, setQuery] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const goToChat = (q: string) => setQuery(q);

  const scrollToProfile = () => {
    document
      .getElementById('complete-profile')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  /* hero animations */
  const topElementVariants = {
    hidden: { opacity: 0, y: -60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' as const },
    },
  };
  const bottomElementVariants = {
    hidden: { opacity: 0, y: 80 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: 0.2, ease: 'easeOut' as const },
    },
  };

  useEffect(() => {
    const img = new window.Image();
    img.src = KARAN_PROFILE.avatar;
  }, []);

  if (query !== null) {
    return (
      <Chat
        initialQuery={query}
        onBack={() => {
          setQuery(null);
          setInput('');
        }}
      />
    );
  }

  return (
    <div className="flex w-full flex-col">
      {/* Section 1: Toukoum-style Interactive AI Hero */}
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pb-10 md:pb-16">
        {/* big blurred footer word */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden">
          <div
            className="hidden bg-gradient-to-b from-neutral-500/10 to-neutral-500/0 bg-clip-text text-[10rem] leading-none font-black text-transparent select-none sm:block lg:text-[16rem]"
            style={{ marginBottom: '-2.5rem' }}
          >
            {KARAN_PROFILE.username}
          </div>
        </div>

        {/* header */}
        <motion.div
          className="z-1 mt-16 mb-6 flex flex-col items-center text-center md:mt-4 md:mb-8"
          variants={topElementVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="z-100">
            <WelcomeModal />
          </div>

          <h2 className="text-secondary-foreground mt-1 text-xl font-semibold md:text-2xl">
            Hey, I&apos;m {KARAN_PROFILE.shortName} 👋
          </h2>
          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl">
            {KARAN_PROFILE.heroTitle}
          </h1>
        </motion.div>

        {/* centre profile avatar */}
        <div className="relative z-10 h-52 w-52 overflow-hidden rounded-full sm:h-64 sm:w-64">
          <Image
            src={KARAN_PROFILE.avatar}
            alt={KARAN_PROFILE.name}
            width={1000}
            height={1000}
            priority
            className="h-full w-full object-cover object-top"
          />
        </div>

        {/* input + quick buttons + View Complete Profile button */}
        <motion.div
          variants={bottomElementVariants}
          initial="hidden"
          animate="visible"
          className="z-10 mt-6 flex w-full flex-col items-center justify-center md:px-0"
        >
          {/* free-form question */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (input.trim()) goToChat(input.trim());
            }}
            className="relative w-full max-w-lg"
          >
            <div className="mx-auto flex items-center rounded-full border border-neutral-200 bg-white/30 py-2.5 pr-2 pl-6 backdrop-blur-lg transition-all hover:border-neutral-300 dark:border-neutral-700 dark:bg-neutral-800 dark:hover:border-neutral-600">
              <input
                ref={inputRef}
                type="text"
                maxLength={1000}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything…"
                className="w-full border-none bg-transparent text-base text-neutral-800 placeholder:text-neutral-500 focus:outline-none dark:text-neutral-200 dark:placeholder:text-neutral-500"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Submit question"
                className="flex items-center justify-center rounded-full bg-[#0171E3] p-2.5 text-white transition-colors hover:bg-blue-600 disabled:opacity-70 dark:bg-blue-600 dark:hover:bg-blue-700"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </form>

          {/* quick-question grid + View Complete Profile button spanning Projects -> Fun */}
          <div className="mt-4 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {questionConfig.map(({ key, color, icon: Icon }) => (
              <Button
                key={key}
                onClick={() => goToChat(questions[key])}
                variant="outline"
                className="border-border hover:bg-border/30 aspect-square w-full cursor-pointer rounded-2xl border bg-white/30 py-8 shadow-none backdrop-blur-lg active:scale-95 md:p-10"
              >
                <div className="flex h-full flex-col items-center justify-center gap-1 text-gray-700">
                  <Icon size={22} strokeWidth={2} color={color} />
                  <span className="text-xs font-medium sm:text-sm">{key}</span>
                </div>
              </Button>
            ))}

            {/* View Complete Profile button: same style, spanning from Projects (col 2) to Fun (col 4) */}
            <Button
              type="button"
              onClick={scrollToProfile}
              variant="outline"
              className="border-border hover:bg-border/30 col-span-1 w-full cursor-pointer rounded-2xl border bg-white/30 py-6 shadow-none backdrop-blur-lg active:scale-95 sm:col-span-3 md:col-span-3 md:col-start-2"
            >
              <div className="flex items-center justify-center gap-2 text-gray-700">
                <span className="text-xs font-medium sm:text-sm">
                  View Complete Profile
                </span>
                <ArrowDown size={16} strokeWidth={2} className="text-red-500" />
              </div>
            </Button>
          </div>
        </motion.div>
        <FluidCursor />
      </div>

      {/* Section 2: metawka.xyz-style Complete Profile */}
      <CompleteProfile />
    </div>
  );
}

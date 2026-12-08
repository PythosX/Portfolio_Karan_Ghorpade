import { tool } from 'ai';
import { z } from 'zod';
import { KARAN_PROFILE } from '@/data/karan';

export const getPresentation = tool({
  description:
    'This tool returns a concise personal introduction of Karan Dnyandeo Ghorpade (PythosX). It is used to answer "Who are you?" or "Tell me about yourself"',
  parameters: z.object({}),
  execute: async () => {
    return {
      presentation: KARAN_PROFILE.bio,
    };
  },
});

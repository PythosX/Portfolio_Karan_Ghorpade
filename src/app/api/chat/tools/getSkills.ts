import { tool } from 'ai';
import { z } from 'zod';
import { KARAN_PROFILE } from '@/data/karan';

export const getSkills = tool({
  description:
    'This tool shows Karan (PythosX) coding languages and technical skills.',
  parameters: z.object({}),
  execute: async () => {
    return {
      languages: KARAN_PROFILE.languages,
      message:
        'Here are my core coding languages (HTML, CSS, JavaScript, Python) along with the frameworks and AI tools I build with.',
    };
  },
});

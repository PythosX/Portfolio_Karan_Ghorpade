import { tool } from 'ai';
import { z } from 'zod';

export const getProjects = tool({
  description:
    'This tool will show a list of all featured projects made by Karan (PythosX)',
  parameters: z.object({}),
  execute: async () => {
    return 'Here are my featured projects in priority order! Click any card to inspect the tech stack, GitHub repository, and live demo.';
  },
});

import { tool } from 'ai';
import { z } from 'zod';

export const getInternship = tool({
  description:
    'Provides details about Karan availability for internships, hackathons, and engineering collaborations.',
  parameters: z.object({}),
  execute: async () => {
    return "I'm open to software engineering, AI, and full-stack internships as well as exciting hackathon collaborations!";
  },
});

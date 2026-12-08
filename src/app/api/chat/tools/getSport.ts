import { tool } from 'ai';
import { z } from 'zod';

export const getSports = tool({
  description:
    'This tool shares Karan hobbies and interests outside of coding.',
  parameters: z.object({}),
  execute: async () => {
    return 'Outside of coding, I love exploring AI experiments, hackathons, tech blogging on Pythos_Studio, and building creative tools.';
  },
});

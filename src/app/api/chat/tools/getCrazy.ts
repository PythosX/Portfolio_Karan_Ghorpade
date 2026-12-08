import { tool } from 'ai';
import { z } from 'zod';

export const getCrazy = tool({
  description:
    'This tool tells a fun or crazy story about Karan (PythosX) and his hackathon builds.',
  parameters: z.object({}),
  execute: async () => {
    return 'Building multi-agent AI systems and Telegram-connected bots in 24-hour and 30-hour hackathons like Agentix and Shadow Assistant!';
  },
});

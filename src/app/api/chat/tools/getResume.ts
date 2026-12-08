import { tool } from 'ai';
import { z } from 'zod';

export const getResume = tool({
  description:
    'This tool shows Karan Dnyandeo Ghorpade education and profile summary.',
  parameters: z.object({}),
  execute: async () => {
    return 'Here is my education and profile summary — you can also scroll to the Complete Profile section on the home page!';
  },
});

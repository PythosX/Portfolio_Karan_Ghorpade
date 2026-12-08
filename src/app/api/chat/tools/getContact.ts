import { tool } from 'ai';
import { z } from 'zod';
import { KARAN_PROFILE } from '@/data/karan';

export const getContact = tool({
  description:
    'This tool returns Karan Dnyandeo Ghorpade contact details including email, phone, GitHub, and LinkedIn.',
  parameters: z.object({}),
  execute: async () => {
    return {
      name: KARAN_PROFILE.name,
      email: KARAN_PROFILE.email,
      phone: KARAN_PROFILE.phone,
      github: KARAN_PROFILE.github,
      linkedin: KARAN_PROFILE.linkedin,
      location: KARAN_PROFILE.location,
    };
  },
});

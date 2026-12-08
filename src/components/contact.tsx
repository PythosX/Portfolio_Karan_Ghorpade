'use client';

import { KARAN_PROFILE } from '@/data/karan';
import { ChevronRight } from 'lucide-react';
import React from 'react';

export function Contact() {
  const contactInfo = {
    name: KARAN_PROFILE.name,
    email: KARAN_PROFILE.email,
    phone: KARAN_PROFILE.phone,
    handle: `@${KARAN_PROFILE.username}`,
    socials: [
      {
        name: 'GitHub',
        url: KARAN_PROFILE.github,
      },
      {
        name: 'LinkedIn',
        url: KARAN_PROFILE.linkedin,
      },
      {
        name: 'Phone',
        url: `tel:${KARAN_PROFILE.phone.replace(/\s+/g, '')}`,
      },
    ],
  };

  const openLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="mx-auto mt-8 w-full">
      <div className="bg-accent w-full overflow-hidden rounded-3xl px-6 py-8 font-sans sm:px-10 md:px-16 md:py-12">
        {/* Header Section */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-foreground text-3xl font-semibold md:text-4xl">
            Contacts
          </h2>
          <span className="mt-2 text-muted-foreground sm:mt-0">
            {contactInfo.handle} • {KARAN_PROFILE.location}
          </span>
        </div>

        {/* Email & Phone Section */}
        <div className="mt-8 flex flex-col md:mt-10">
          <div
            className="group mb-3 cursor-pointer"
            onClick={() => openLink(`mailto:${contactInfo.email}`)}
          >
            <div className="flex items-center gap-1">
              <span className="text-base font-medium text-blue-500 hover:underline sm:text-lg">
                {contactInfo.email}
              </span>
              <ChevronRight className="h-5 w-5 text-blue-500 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
          <p className="mb-5 text-sm text-muted-foreground">
            {contactInfo.phone}
          </p>

          {/* Social Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-5 sm:gap-x-8">
            {contactInfo.socials.map((social) => (
              <button
                key={social.name}
                className="text-muted-foreground hover:text-foreground cursor-pointer text-sm transition-colors"
                onClick={() => openLink(social.url)}
                title={social.name}
              >
                {social.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;

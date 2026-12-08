'use client';

import { KARAN_PROFILE } from '@/data/karan';
import React from 'react';

export function Resume() {
  return (
    <div className="mx-auto w-full py-4 font-sans">
      <div className="rounded-2xl bg-accent p-6 space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            {KARAN_PROFILE.name} — Education & Profile
          </h3>
          <p className="text-sm text-muted-foreground">
            {KARAN_PROFILE.role} • {KARAN_PROFILE.location}
          </p>
        </div>
        <div className="space-y-3">
          {KARAN_PROFILE.education.map((edu) => (
            <div key={edu.institution} className="rounded-xl bg-background/60 p-4">
              <p className="font-medium text-foreground">{edu.institution}</p>
              <p className="text-sm text-muted-foreground">
                {edu.degree} | {edu.period} • {edu.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Resume;

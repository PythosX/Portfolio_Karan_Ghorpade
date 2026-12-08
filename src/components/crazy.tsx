'use client';

import React from 'react';

const Crazy = () => {
  return (
    <div className="mx-auto w-full rounded-3xl bg-accent p-6 md:p-10">
      <h2 className="text-foreground text-2xl font-semibold md:text-3xl">
        24h & 30h Hackathon Sprints
      </h2>
      <p className="mt-3 text-muted-foreground leading-relaxed">
        Shipping full AI agent systems like <strong>Shadow Assistant</strong>{' '}
        (30-hour WeCodeCoder Hackathon) and <strong>Agentix</strong> (24-hour
        multi-agent workspace) from scratch under tight deadlines!
      </p>
    </div>
  );
};

export default Crazy;

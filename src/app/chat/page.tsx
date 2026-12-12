'use client';

import Chat from '@/components/chat/chat';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function ChatFromUrl() {
  const router = useRouter();
  const query = useSearchParams().get('query') ?? '';
  return <Chat initialQuery={query} onBack={() => router.push('/')} />;
}

export default function Page() {
  return (
    <Suspense fallback={<div className="p-6">Loading chat…</div>}>
      <ChatFromUrl />
    </Suspense>
  );
}

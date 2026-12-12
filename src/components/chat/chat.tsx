'use client';

import ChatMessageContent from '@/components/chat/chat-message-content';
import ToolRenderer from '@/components/chat/tool-renderer';
import { useChat } from '@ai-sdk/react';
import { ArrowLeft, ArrowUp, Square } from 'lucide-react';
import { useEffect, useRef } from 'react';

const SUGGESTIONS = {
  Me: 'Who are you?',
  Projects: 'What are your projects?',
  Skills: 'What are your skills?',
  Resume: 'Can I see your resume?',
  Contact: 'How can I contact you?',
};

export default function Chat({
  initialQuery,
  onBack,
}: {
  initialQuery: string;
  onBack: () => void;
}) {
  const { messages, input, setInput, append, status, error, reload, stop } =
    useChat();
  const busy = status === 'submitted' || status === 'streaming';
  const sentInitial = useRef(false);
  const endRef = useRef<HTMLDivElement>(null);

  const send = (text: string) => {
    if (!text.trim() || busy) return;
    append({ role: 'user', content: text.trim() });
    setInput('');
  };

  useEffect(() => {
    if (sentInitial.current || !initialQuery) return;
    sentInitial.current = true;
    append({ role: 'user', content: initialQuery.slice(0, 1000) });
  }, [initialQuery, append]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, status]);

  return (
    <div className="mx-auto flex h-dvh w-full max-w-3xl flex-col">
      <header className="flex items-center gap-3 border-b px-4 py-3">
        <button onClick={onBack} aria-label="Back to home" className="p-1">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <img src="/profile.png" alt="" className="h-9 w-9 rounded-full object-cover object-top" />
        <span className="font-semibold">Chat with Karan’s AI</span>
      </header>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
        {messages.length === 0 && (
          <p className="text-muted-foreground">Ask about my projects, skills or experience.</p>
        )}
        {messages.map((m) =>
          m.role === 'user' ? (
            <div key={m.id} className="ml-auto w-fit max-w-[85%] rounded-2xl bg-[#0171E3] px-4 py-2 break-words whitespace-pre-wrap text-white">
              {m.content}
            </div>
          ) : (
            <div key={m.id} className="space-y-3">
              <ChatMessageContent message={m} />
              <ToolRenderer
                messageId={m.id}
                toolInvocations={(m.parts ?? []).flatMap((p) =>
                  p.type === 'tool-invocation' && p.toolInvocation.state === 'result'
                    ? [p.toolInvocation]
                    : []
                )}
              />
            </div>
          )
        )}
        {status === 'submitted' && <p className="text-muted-foreground">Thinking…</p>}
        {error && (
          <div role="alert" className="rounded-xl border border-red-300 p-3 text-sm">
            {error.message || 'The message did not go through.'}
            <button onClick={() => reload()} className="ml-3 font-semibold underline">
              Try again
            </button>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="px-4 pb-4">
        <div className="mb-2 flex gap-2 overflow-x-auto">
          {Object.entries(SUGGESTIONS).map(([label, question]) => (
            <button key={label} onClick={() => send(question)} disabled={busy} className="shrink-0 rounded-full border px-3 py-1 text-sm disabled:opacity-50">
              {label}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center rounded-full border py-2 pr-2 pl-5"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={1000}
            placeholder="Ask me anything"
            aria-label="Message"
            className="w-full bg-transparent focus:outline-none"
          />
          <button
            type="button"
            onClick={() => (busy ? stop() : send(input))}
            disabled={!busy && !input.trim()}
            aria-label={busy ? 'Stop reply' : 'Send message'}
            className="rounded-full bg-[#0171E3] p-2 text-white disabled:opacity-50"
          >
            {busy ? <Square className="h-5 w-5" /> : <ArrowUp className="h-5 w-5" />}
          </button>
        </form>
      </div>
    </div>
  );
}

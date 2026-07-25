'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, X } from 'lucide-react';
import AlertCard from './AlertCard';
import SuggestedQuestion from './SuggestedQuestion';
import ChatInput from './ChatInput';

const alerts = [
  {
    title: 'Commercial Fitout',
    description: 'Projected loss',
    value: '-$18,450',
    tone: 'rose' as const,
    cta: 'Investigate',
    secondaryCta: 'Explain',
    details: ['Labour is running 17% over estimate.', 'Material costs have increased this week.', 'A pending variation is still unresolved.'],
  },
  {
    title: 'Overdue Invoices',
    description: 'Cash collection at risk',
    value: '$72,890',
    tone: 'amber' as const,
    cta: 'Review',
    secondaryCta: 'Prioritise',
    details: ['10 invoices remain overdue.', 'The oldest invoice is 41 days late.', 'Collection follow-up is now urgent.'],
  },
  {
    title: 'Cash Flow Forecast',
    description: 'Healthy for the next 30 days',
    value: '$238,000',
    tone: 'emerald' as const,
    cta: 'View',
    secondaryCta: 'Explain',
    details: ['Closing balance remains above plan.', 'Receivables are pacing ahead of forecast.', 'No liquidity risk is visible this month.'],
  },
];

const prompts = [
  'Why is Commercial Fitout losing money?',
  'Forecast next month’s cash flow.',
  'Show my highest profit jobs.',
  'Which customers owe me money?',
  'How can I improve profit this week?',
];

export default function AssistantPanel({
  open,
  onClose,
  greeting,
  aiGreeting,
}: {
  open: boolean;
  onClose: () => void;
  greeting: string;
  aiGreeting: string;
}) {
  const router = useRouter();
  const [messages, setMessages] = useState<Array<{ id: number; role: 'assistant' | 'user'; content: string }>>([
    {
      id: 1,
      role: 'assistant',
      content: `I’ve reviewed your business context. ${aiGreeting}`,
    },
  ]);
  const [draft, setDraft] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [expandedAlert, setExpandedAlert] = useState<number | null>(0);
  const [savedScrollTop, setSavedScrollTop] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollRef.current) return;
    if (open) {
      scrollRef.current.scrollTop = savedScrollTop;
    }
    scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping, open, savedScrollTop]);

  useEffect(() => {
    if (!open && scrollRef.current) {
      setSavedScrollTop(scrollRef.current.scrollTop);
    }
  }, [open]);

  const assistantReply = (input: string) => {
    const value = input.toLowerCase();

    if (value.includes('cash flow')) {
      return 'Your forecast remains positive through the next 30 days, with receivables supporting a healthy operating buffer and only two invoices due this week.';
    }

    if (value.includes('commercial fitout') || value.includes('losing money')) {
      return 'Commercial Fitout is under pressure from labour variance and a pending variation. Southern Star recommends acting on the approved change before the next closeout review.';
    }

    if (value.includes('profit') || value.includes('margin')) {
      return 'The strongest margin opportunities are in Kitchen Renovation and Leak Detection. I would protect those jobs and focus recovery work on the at-risk fitout.';
    }

    if (value.includes('invoice') || value.includes('owe')) {
      return 'The overdue balance is concentrated in three customer accounts. The best next step is to prioritise collection calls before the end of the week.';
    }

    return 'Southern Star is reviewing the live context around jobs, cash and margin to give you a practical recommendation right away.';
  };

  const submitPrompt = (override?: string) => {
    const value = (override ?? draft).trim();
    if (!value) return;

    setMessages((current) => [...current, { id: Date.now(), role: 'user', content: value }]);
    setDraft('');
    setIsTyping(true);

    window.setTimeout(() => {
      setMessages((current) => [...current, { id: Date.now() + 1, role: 'assistant', content: assistantReply(value) }]);
      setIsTyping(false);
    }, 1800);
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-slate-950/30 backdrop-blur-[2px] transition-all duration-300 ${open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onClose}
      />
      <aside
        className={`fixed right-0 top-0 z-40 flex h-screen max-h-screen w-[calc(100vw-1rem)] max-w-[460px] flex-col overflow-hidden border-l border-white/10 bg-[#07111f] text-slate-200 shadow-[0_35px_120px_rgba(15,23,42,0.18)] transition-all duration-300 ease-out ${open ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-3.5 lg:px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-500/10 text-sky-300">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">Southern Star</p>
              <h2 className="text-[16px] font-semibold tracking-tight text-white">Southern Star</h2>
              <p className="text-sm text-slate-400">Your AI Business Partner</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-full border border-white/10 bg-white/10 p-2 text-slate-300 transition hover:bg-white/15">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-3.5 py-3.5 lg:px-4 lg:py-4">
          <div className="rounded-[30px] border border-white/10 bg-gradient-to-br from-[#0d1b2d] to-[#07111f] p-4">
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <p className="text-[20px] font-semibold tracking-tight text-white">{greeting}, Nathan.</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                {aiGreeting}
              </p>
            </div>

            <div className="mt-4 rounded-[24px] border border-white/10 bg-[#07111f]/70 p-3">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-[0.27em] text-slate-500">Conversation</p>
                <span className="rounded-full border border-sky-400/20 bg-sky-500/10 px-2.5 py-1 text-[11px] font-semibold text-sky-300">Live</span>
              </div>
              <div className="mt-3 space-y-2">
                {messages.map((message) => (
                  <div key={message.id} className={`rounded-2xl px-3.5 py-2.5 text-sm leading-6 ${message.role === 'assistant' ? 'bg-white/5 text-slate-200' : 'bg-sky-500/15 text-slate-100'}`}>
                    {message.content}
                  </div>
                ))}
                {isTyping ? (
                  <div className="rounded-2xl bg-white/5 px-3.5 py-2.5 text-sm text-slate-200">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-slate-300" />
                      <span className="h-2 w-2 animate-pulse rounded-full bg-slate-300 [animation-delay:120ms]" />
                      <span className="h-2 w-2 animate-pulse rounded-full bg-slate-300 [animation-delay:240ms]" />
                      <span className="ml-1">Southern Star is analysing your business...</span>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-[0.27em] text-slate-500">Executive signals</p>
                <span className="rounded-full border border-sky-400/20 bg-sky-500/10 px-2.5 py-1 text-[11px] font-semibold text-sky-300">Live</span>
              </div>
              <div className="mt-3 space-y-2">
                {alerts.map((alert, index) => (
                  <AlertCard
                    key={alert.title}
                    {...alert}
                    isExpanded={expandedAlert === index}
                    onToggle={() => setExpandedAlert((current) => (current === index ? null : index))}
                    onDismiss={() => setExpandedAlert(null)}
                    onInvestigate={() => {
                      onClose();
                      router.push('/investigate');
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.27em] text-slate-500">Suggested prompts</p>
              <div className="mt-3 space-y-2">
                {prompts.map((prompt) => (
                  <SuggestedQuestion key={prompt} prompt={prompt} onClick={() => submitPrompt(prompt)} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 bg-[#07111f]/95 px-3.5 py-3.5 lg:px-4 lg:py-4">
          <ChatInput value={draft} onChange={setDraft} onSubmit={() => submitPrompt()} disabled={isTyping} />
        </div>
      </aside>
    </>
  );
}

'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Home, BriefcaseBusiness, CircleDollarSign, Users, ReceiptText, BarChart3, Bot, Settings, Sparkles } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', icon: Home, href: '/' },
  { label: 'Jobs', icon: BriefcaseBusiness, href: '/jobs' },
  { label: 'Cash Flow', icon: CircleDollarSign, href: '/cash-flow' },
  { label: 'Customers', icon: Users, href: '/customers' },
  { label: 'Invoices', icon: ReceiptText, href: '/invoices' },
  { label: 'Reports', icon: BarChart3, href: '/reports' },
  { label: 'AI Assistant', icon: Bot, href: '/ai' },
  { label: 'Settings', icon: Settings, href: '/settings' },
];

export default function Sidebar({ onOpenAssistant }: { onOpenAssistant?: () => void }) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <aside className="hidden w-72 shrink-0 flex-col justify-between rounded-[32px] bg-[#07111f] p-6 text-slate-200 lg:flex">
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-300">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-semibold text-white">Southern Star</p>
            <p className="text-sm text-slate-400">AI business assistant</p>
          </div>
        </div>

        <nav className="mt-8 space-y-1.5">
          {navItems.map(({ label, icon: Icon, href }) => {
            const active = pathname === href;
            return (
              <button
                key={label}
                className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition ${
                  active
                    ? 'bg-sky-500/15 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]'
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-100'
                }`}
                onClick={() => {
                  if (label === 'AI Assistant') {
                    onOpenAssistant?.();
                    return;
                  }
                  if (href) router.push(href);
                }}
              >
                <Icon className="h-4.5 w-4.5" />
                {label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
        <p className="text-sm font-medium text-white">Operations health</p>
        <p className="mt-1 text-sm text-slate-400">4 jobs require attention today.</p>
        <div className="mt-4 h-2 rounded-full bg-white/10">
          <div className="h-2 w-3/4 rounded-full bg-sky-400" />
        </div>
      </div>
    </aside>
  );
}

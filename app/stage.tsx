'use client';

import { useEffect, useMemo, useState } from 'react';
import { Bot, Banknote, BriefcaseBusiness, ReceiptText, TrendingUp } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';
import ChartCard from '../components/ChartCard';
import ProfitTable from '../components/ProfitTable';
import AssistantPanel from '../components/AssistantPanel';
import AppShell from '../components/AppShell';

export default function StagePage() {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const now = new Date();
  const greeting = useMemo(() => {
    const hour = now.getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }, [now]);

  const aiGreeting = useMemo(() => {
    const hour = now.getHours();
    if (hour < 12) return 'I’ve pulled together your morning briefing.';
    if (hour < 18) return 'I’ve pulled together your afternoon briefing.';
    return 'I’ve pulled together your evening briefing.';
  }, [now]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAssistantOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <AppShell>
      <section className="rounded-[36px] border border-white/10 bg-[#0d1424] p-8 shadow-[0_25px_80px_rgba(0,0,0,0.24)] sm:p-9 lg:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-slate-500">Southern Star</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {greeting}, Nathan.
            </h1>
            <p className="mt-4 text-base leading-8 text-slate-400 sm:text-lg">
              Here’s what happened overnight. Your team is in a strong position, with one high-value job requiring immediate attention.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-300">
            Updated 6 mins ago
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-2">
        <DashboardCard
          title="Business Bank Account"
          value="$286,400"
          caption="Operating balance holding steady with healthy receivables coverage."
          accent="sky"
          action="+4.2% vs last month"
          icon={Banknote}
          href="/bank"
        />
        <DashboardCard
          title="Profit This Month"
          value="$72,100"
          caption="Revenue $216,000 • Expenses $143,900 • Net profit $72,100"
          accent="emerald"
          action="Target on track"
          icon={TrendingUp}
          href="/profit"
        />
        <DashboardCard
          title="Jobs At Risk"
          value="3"
          caption="Estimated exposure of $36,200 across active jobs with margin pressure."
          accent="amber"
          action="2 require review today"
          icon={BriefcaseBusiness}
          href="/jobs"
        />
        <DashboardCard
          title="Invoices Due"
          value="11"
          caption="$48,900 owed with 4 invoices now overdue and needing follow-up."
          accent="rose"
          action="Priority collection"
          icon={ReceiptText}
          href="/invoices"
        />
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <ChartCard
          title="Cash Flow Forecast"
          value="$184k"
          subtitle="30-day forecast remains positive with a healthy buffer into next month."
        />
        <ChartCard
          title="Weekly Momentum"
          value="+18.4%"
          subtitle="Margin uplift across plumbing, roofing and maintenance jobs this week."
          bars={[40, 48, 52, 70, 64, 78, 90]}
        />
      </section>

      <ProfitTable />

      {!assistantOpen ? (
        <button
          onClick={() => setAssistantOpen(true)}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full border border-white/10 bg-[#07111f] px-4 py-3 text-sm font-semibold text-white shadow-[0_20px_60px_rgba(2,6,23,0.25)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#0d1b2d]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/15 text-sky-300">
            <Bot className="h-5 w-5" />
          </div>
          <span>Southern Star</span>
          <span className="rounded-full bg-sky-500/20 px-2.5 py-1 text-xs font-semibold text-sky-300">3</span>
        </button>
      ) : null}

      <AssistantPanel open={assistantOpen} onClose={() => setAssistantOpen(false)} greeting={greeting} aiGreeting={aiGreeting} />
    </AppShell>
  );
}

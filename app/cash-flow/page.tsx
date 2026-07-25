import AppShell from '../../components/AppShell';

export default function CashFlowPage() {
  return (
    <AppShell>
      <section className="rounded-[36px] border border-slate-200/80 bg-white p-8 text-slate-900 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Cash flow</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">30-day outlook</h1>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">Healthy buffer</div>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-500">Projected balance</p>
            <p className="mt-3 text-4xl font-semibold text-slate-900">$184,000</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">Positive inflows remain ahead of seasonal expenses, keeping the week stable.</p>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-white p-6">
            <p className="text-sm font-semibold text-slate-500">Watchlist</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>• 2 invoices due this week</li>
              <li>• One large supplier payment next Friday</li>
              <li>• Strong retention from maintenance work</li>
            </ul>
          </div>
        </div>
      </section>
    </AppShell>
  );
}

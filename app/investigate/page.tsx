import AppShell from '../../components/AppShell';

export default function InvestigatePage() {
  return (
    <AppShell>
      <section className="rounded-[36px] border border-slate-200/80 bg-white p-8 text-slate-900 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">AI investigation</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Commercial Fitout</h1>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">Confidence 92%</div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_0.85fr]">
          <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Projected loss</p>
            <p className="mt-4 text-5xl font-semibold tracking-tight text-slate-900">-$18,450</p>
            <p className="mt-5 text-sm leading-8 text-slate-600">The pressure is concentrated in labour productivity, delayed procurement approvals and a variation that has not yet been signed off.</p>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Reasons</p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
              <li>• Labour is running 17% above estimate</li>
              <li>• Material costs have increased from the last procurement cycle</li>
              <li>• Outstanding variation has not been approved</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="rounded-[32px] border border-slate-200 bg-white p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Recommended actions</p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
              <li>1. Re-sequence labour to the highest margin tasks.</li>
              <li>2. Submit approved variation immediately.</li>
              <li>3. Freeze non-essential material spend until approval.</li>
            </ul>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Recoverable margin</p>
            <p className="mt-4 text-4xl font-semibold text-slate-900">+$12,300</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">If the recommendations are followed, Southern Star estimates a materially healthier outcome by month-end.</p>
          </div>
        </div>
      </section>
    </AppShell>
  );
}

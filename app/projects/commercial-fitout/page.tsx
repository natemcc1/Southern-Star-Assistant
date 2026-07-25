import AppShell from '../../../components/AppShell';

export default function ProjectDetailPage() {
  return (
    <AppShell>
      <section className="rounded-[36px] border border-slate-200/80 bg-white p-8 text-slate-900 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Project details</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Commercial Fitout</h1>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">At risk</div>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-500">Financial snapshot</p>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between"><span>Revenue</span><span className="font-semibold text-slate-900">$184,500</span></div>
              <div className="flex items-center justify-between"><span>Costs</span><span className="font-semibold text-slate-900">$142,000</span></div>
              <div className="flex items-center justify-between"><span>Estimated profit</span><span className="font-semibold text-slate-900">$42,500</span></div>
              <div className="flex items-center justify-between"><span>Margin</span><span className="font-semibold text-slate-900">23%</span></div>
            </div>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-white p-6">
            <p className="text-sm font-semibold text-slate-500">Timeline</p>
            <p className="mt-3 text-2xl font-semibold text-slate-900">14 days remaining</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">The project remains on track for handover, but labour pressure and a pending variation are compressing margin.</p>
          </div>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-500">Labour chart</p>
            <div className="mt-4 flex h-32 items-end gap-2">
              {[40, 65, 54, 78, 92].map((height) => (
                <div key={height} className="flex-1 rounded-t-full bg-sky-500/70" style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-500">Material costs</p>
            <p className="mt-3 text-3xl font-semibold text-slate-900">$28,400</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">Material spend is above forecast due to a late procurement change and supplier price movement.</p>
          </div>
        </div>
        <div className="mt-8 rounded-[28px] border border-slate-200 bg-white p-6">
          <p className="text-sm font-semibold text-slate-500">AI summary</p>
          <p className="mt-3 text-lg leading-8 text-slate-700">Southern Star recommends closing the pending variation quickly, shifting labour to the highest margin activity, and re-sequencing procurement to protect cash.</p>
        </div>
      </section>
    </AppShell>
  );
}

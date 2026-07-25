import AppShell from '../../components/AppShell';

export default function JobsPage() {
  return (
    <AppShell>
      <section className="rounded-[36px] border border-slate-200/80 bg-white p-8 text-slate-900 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Jobs</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Attention required</h1>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">3 at risk</div>
        </div>
        <div className="mt-8 space-y-4">
          {[
            ['Commercial Fitout', 'At risk', 'Labour pressure and a pending variation'],
            ['Bathroom Upgrade', 'Monitor', 'Supplier lead times are extending'],
            ['Leak Detection', 'Healthy', 'Margin remains strong'],
          ].map(([name, status, detail]) => (
            <div key={name} className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-slate-900">{name}</p>
                  <p className="mt-1 text-sm text-slate-600">{detail}</p>
                </div>
                <div className="rounded-full bg-white px-3 py-2 text-sm font-semibold text-slate-700">{status}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}

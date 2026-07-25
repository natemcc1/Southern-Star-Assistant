import AppShell from '../../components/AppShell';

export default function ReportsPage() {
  return (
    <AppShell>
      <section className="rounded-[36px] border border-slate-200/80 bg-white p-8 text-slate-900 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Reports</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Executive reporting</h1>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">Weekly snapshot</div>
        </div>
        <div className="mt-8 rounded-[28px] border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm leading-8 text-slate-600">The operation remains resilient with stable cash coverage and a healthy backlog. Southern Star recommends protecting margin through tighter variation management.</p>
        </div>
      </section>
    </AppShell>
  );
}

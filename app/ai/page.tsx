import AppShell from '../../components/AppShell';

export default function AiPage() {
  return (
    <AppShell>
      <section className="rounded-[36px] border border-slate-200/80 bg-white p-8 text-slate-900 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Southern Star</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Business companion workspace</h1>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">Always on</div>
        </div>
      </section>
    </AppShell>
  );
}

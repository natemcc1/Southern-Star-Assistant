import AppShell from '../../components/AppShell';

export default function BankPage() {
  return (
    <AppShell>
      <section className="rounded-[36px] border border-slate-200/80 bg-white p-8 text-slate-900 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Bank account</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Business cash position</h1>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">Updated 5 mins ago</div>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-500">Available balance</p>
            <p className="mt-3 text-4xl font-semibold text-slate-900">$286,400</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">Operating balance remains healthy with 11 days of cover and strong receivables certainty.</p>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-white p-6">
            <p className="text-sm font-semibold text-slate-500">Incoming cash</p>
            <p className="mt-3 text-3xl font-semibold text-slate-900">$84,200</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">Predicted this week from completed jobs and overdue collections.</p>
          </div>
        </div>
      </section>
    </AppShell>
  );
}

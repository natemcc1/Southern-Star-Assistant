import AppShell from '../../components/AppShell';

export default function InvoicesPage() {
  return (
    <AppShell>
      <section className="rounded-[36px] border border-slate-200/80 bg-white p-8 text-slate-900 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Invoices</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Collections and ageing</h1>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">4 past due</div>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {[
            ['Outstanding', '$48,900'],
            ['Overdue', '$14,300'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm font-semibold text-slate-500">{label}</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">{value}</p>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}

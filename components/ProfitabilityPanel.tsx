type JobRow = {
  name: string;
  code: string;
  margin: string;
  delta: string;
  status: 'At risk' | 'Monitor' | 'Healthy';
};

const jobs: JobRow[] = [
  { name: 'West End Fitout', code: 'PRJ-104', margin: '4.8%', delta: '-2.3%', status: 'At risk' },
  { name: 'Riverside Maintenance', code: 'PRJ-217', margin: '6.4%', delta: '-1.6%', status: 'Monitor' },
  { name: 'Harbour View Office', code: 'PRJ-333', margin: '13.2%', delta: '+0.7%', status: 'Healthy' }
];

export default function ProfitabilityPanel() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-[#111827] p-6 shadow-[0_25px_80px_rgba(0,0,0,0.28)] sm:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Operations snapshot</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Jobs needing attention</h2>
        </div>
        <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10">
          Export view
        </button>
      </div>

      <div className="mt-8 overflow-hidden rounded-[24px] border border-white/10">
        <div className="grid grid-cols-[1.4fr_0.7fr_0.6fr_0.5fr] bg-slate-900/90 px-5 py-4 text-xs uppercase tracking-[0.28em] text-slate-500">
          <span>Job</span>
          <span>Code</span>
          <span>Margin</span>
          <span>Status</span>
        </div>
        {jobs.map((job) => (
          <div key={job.code} className="grid grid-cols-[1.4fr_0.7fr_0.6fr_0.5fr] items-center border-t border-white/10 bg-[#0f172a] px-5 py-4 text-sm text-slate-300">
            <div>
              <p className="font-medium text-white">{job.name}</p>
              <p className="mt-1 text-xs text-slate-500">Updated 8 mins ago</p>
            </div>
            <span>{job.code}</span>
            <div>
              <p className="font-medium text-white">{job.margin}</p>
              <p className="mt-1 text-xs text-slate-500">{job.delta}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${job.status === 'At risk' ? 'bg-rose-500/15 text-rose-300' : job.status === 'Monitor' ? 'bg-amber-500/15 text-amber-300' : 'bg-emerald-500/15 text-emerald-300'}`}>
              {job.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

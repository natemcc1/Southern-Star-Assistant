'use client';

type JobProfitabilityCardProps = {
  jobName: string;
  projectCode: string;
  marginPercent: number;
  cost: string;
  revenue: string;
  onUnderstand: () => void;
};

export function JobProfitabilityCard({
  jobName,
  projectCode,
  marginPercent,
  cost,
  revenue,
  onUnderstand
}: JobProfitabilityCardProps) {
  return (
    <div className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Job</p>
          <h3 className="mt-1 text-xl font-semibold text-slate-100">{jobName}</h3>
          <p className="text-sm text-slate-400">Project code {projectCode}</p>
        </div>
        <div className="rounded-3xl bg-slate-950 px-4 py-3 text-right text-sm text-slate-200 ring-1 ring-slate-700/60">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Margin</p>
          <p className="mt-1 text-2xl font-semibold text-rose-400">{marginPercent}%</p>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300 ring-1 ring-slate-700/60">
          <p className="text-slate-500">Total cost</p>
          <p className="mt-2 text-lg font-semibold text-slate-100">{cost}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300 ring-1 ring-slate-700/60">
          <p className="text-slate-500">Total revenue</p>
          <p className="mt-2 text-lg font-semibold text-slate-100">{revenue}</p>
        </div>
      </div>
      <button
        type="button"
        className="mt-6 w-full rounded-2xl bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
        onClick={onUnderstand}
      >
        Mark as reviewed
      </button>
    </div>
  );
}

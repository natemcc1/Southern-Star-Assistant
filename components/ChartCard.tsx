import { TrendingUp } from 'lucide-react';

export default function ChartCard({
  title,
  value,
  subtitle,
  bars = [42, 58, 63, 49, 72, 70, 82],
}: {
  title: string;
  value: string;
  subtitle: string;
  bars?: number[];
}) {
  return (
    <div className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,0.04)]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
        </div>
        <div className="rounded-2xl bg-emerald-50 p-2 text-emerald-600">
          <TrendingUp className="h-4 w-4" />
        </div>
      </div>
      <div className="mt-6 flex h-24 items-end gap-2">
        {bars.map((bar, index) => (
          <div key={`${bar}-${index}`} className="flex-1 rounded-t-full bg-gradient-to-t from-sky-500 to-sky-300" style={{ height: `${bar}%` }} />
        ))}
      </div>
      <p className="mt-4 text-sm text-slate-500">{subtitle}</p>
    </div>
  );
}

type BadgeTone = 'green' | 'orange' | 'red' | 'blue' | 'slate';

export default function MetricBadge({ label, tone = 'blue' }: { label: string; tone?: BadgeTone }) {
  const toneClasses: Record<BadgeTone, string> = {
    green: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    orange: 'bg-amber-50 text-amber-700 ring-amber-200',
    red: 'bg-rose-50 text-rose-700 ring-rose-200',
    blue: 'bg-sky-50 text-sky-700 ring-sky-200',
    slate: 'bg-slate-100 text-slate-700 ring-slate-200',
  };

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${toneClasses[tone]}`}>
      {label}
    </span>
  );
}

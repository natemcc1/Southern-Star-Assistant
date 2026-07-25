type MetricCardProps = {
  label: string;
  value: string;
  caption: string;
  tone: 'teal' | 'amber' | 'slate';
};

export default function MetricCard({ label, value, caption, tone }: MetricCardProps) {
  const toneClasses = {
    teal: 'border-emerald-400/20 bg-emerald-500/10 text-emerald-300',
    amber: 'border-amber-400/20 bg-amber-500/10 text-amber-300',
    slate: 'border-white/10 bg-white/5 text-slate-300'
  }[tone];

  return (
    <div className={`rounded-[24px] border p-5 ${toneClasses}`}>
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
      <p className="mt-2 text-sm leading-6 text-slate-300">{caption}</p>
    </div>
  );
}

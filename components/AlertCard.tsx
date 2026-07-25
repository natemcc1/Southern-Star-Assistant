type AlertTone = 'rose' | 'amber' | 'emerald';

export default function AlertCard({
  title,
  description,
  value,
  tone,
  cta,
  secondaryCta,
  details,
  isExpanded,
  onToggle,
  onDismiss,
  onInvestigate,
}: {
  title: string;
  description: string;
  value: string;
  tone: AlertTone;
  cta: string;
  secondaryCta: string;
  details: string[];
  isExpanded: boolean;
  onToggle: () => void;
  onDismiss: () => void;
  onInvestigate: () => void;
}) {
  const toneStyles: Record<AlertTone, string> = {
    rose: 'border-rose-500/20 bg-rose-500/10 text-rose-100',
    amber: 'border-amber-500/20 bg-amber-500/10 text-amber-100',
    emerald: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-100',
  };

  return (
    <div className={`overflow-hidden rounded-[24px] border p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-300 ${toneStyles[tone]}`}>
      <div
        className="flex w-full items-start justify-between gap-3 text-left"
        onClick={onToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onToggle();
          }
        }}
      >
        <div>
          <p className="text-[15px] font-semibold text-white">{title}</p>
          <p className="mt-1 text-sm text-slate-300">{description}</p>
        </div>
        <div className="shrink-0 rounded-2xl border border-white/10 bg-white/10 px-3 py-1.5 text-sm font-semibold text-white">
          {value}
        </div>
      </div>

      <div className={`grid transition-all duration-300 ${isExpanded ? 'mt-3 grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <div className="rounded-[20px] border border-white/10 bg-[#07111f]/60 p-3">
            <p className="text-sm leading-6 text-slate-200/90">
              The issue is concentrated around labour pressure, margin dilution and timing risk. Southern Star recommends a focused response this afternoon.
            </p>
            <div className="mt-3 flex items-center justify-between text-sm text-slate-300">
              <span>Timeline</span>
              <span className="font-semibold text-white">Today • 2pm</span>
            </div>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-200/90">
              {details.map((detail) => (
                <li key={detail} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/70" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                className="rounded-2xl border border-white/10 bg-white/10 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/15"
                onClick={onInvestigate}
              >
                {cta}
              </button>
              <button
                className="rounded-2xl border border-white/10 bg-transparent px-3 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
                onClick={onDismiss}
              >
                {secondaryCta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

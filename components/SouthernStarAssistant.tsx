type Suggestion = {
  title: string;
  detail: string;
};

const suggestions: Suggestion[] = [
  {
    title: 'Review margin drift',
    detail: 'Two jobs now sit below the 12% target threshold.'
  },
  {
    title: 'Flag timing risk',
    detail: 'Mobilisation costs are higher than expected this week.'
  },
  {
    title: 'Prep client note',
    detail: 'A short note is ready to send for West End Fitout.'
  }
];

export default function SouthernStarAssistant() {
  return (
    <aside className="fixed right-4 top-4 z-40 hidden w-[320px] max-w-[calc(100vw-2rem)] rounded-[30px] border border-white/10 bg-[#0f1727] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.35)] lg:block">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2dd4bf] text-lg font-semibold text-[#07131d]">
          SS
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Southern Star Assistant</p>
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Profitability review</p>
        </div>
      </div>

      <div className="mt-6 rounded-[24px] border border-emerald-400/20 bg-gradient-to-br from-emerald-500/15 to-cyan-500/10 p-4">
        <p className="text-xs uppercase tracking-[0.3em] text-emerald-300">Suggested action</p>
        <p className="mt-3 text-lg font-semibold text-white">Reprice the Riverside Maintenance job before the next invoice.</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Current margin sits at 6.4%, which is below the team target for repeat work.
        </p>
      </div>

      <div className="mt-6">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Focus list</p>
        <ul className="mt-4 space-y-3">
          {suggestions.map((item) => (
            <li key={item.title} className="rounded-2xl border border-white/10 bg-slate-900/70 p-3">
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="mt-1 text-sm leading-6 text-slate-400">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <button className="rounded-2xl bg-[#2dd4bf] px-4 py-3 text-sm font-semibold text-[#05131a] transition hover:bg-[#5eead4]">
          Review jobs
        </button>
        <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10">
          Share summary
        </button>
      </div>
    </aside>
  );
}

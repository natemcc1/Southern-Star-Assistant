export default function SuggestedQuestion({ prompt, onClick }: { prompt: string; onClick?: () => void }) {
  return (
    <button
      className="group flex w-full items-center justify-between rounded-[20px] border border-white/10 bg-white/5 px-3.5 py-2.75 text-left text-sm text-slate-200 transition duration-200 hover:-translate-y-0.5 hover:border-sky-400/30 hover:bg-white/10"
      onClick={onClick}
    >
      <span className="pr-3">{prompt}</span>
      <span className="ml-3 rounded-full bg-sky-500/10 px-2 py-1 text-slate-300 transition group-hover:bg-sky-500/20 group-hover:text-white">↗</span>
    </button>
  );
}

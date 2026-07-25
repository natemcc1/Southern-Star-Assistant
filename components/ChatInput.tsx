import { SendHorizonal } from 'lucide-react';

export default function ChatInput({
  value,
  onChange,
  onSubmit,
  disabled = false,
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
}) {
  return (
    <label className="flex items-center gap-2 rounded-[24px] border border-white/10 bg-white/10 px-3 py-3 text-sm text-slate-300 shadow-[0_10px_30px_rgba(2,6,23,0.22)]">
      <input
        className="h-12 w-full bg-transparent pl-2 text-[15px] outline-none placeholder:text-slate-500"
        placeholder="Ask Southern Star anything…"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && value.trim()) {
            event.preventDefault();
            onSubmit();
          }
        }}
        disabled={disabled}
      />
      <button
        type="button"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-500 text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
        onClick={onSubmit}
        disabled={disabled || value.trim().length === 0}
      >
        <SendHorizonal className="h-4 w-4" />
      </button>
    </label>
  );
}

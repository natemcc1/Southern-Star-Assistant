import Link from 'next/link';
import { ArrowUpRight, TrendingUp, TrendingDown, Minus, type LucideIcon } from 'lucide-react';

export default function DashboardCard({
  title,
  value,
  caption,
  accent = 'sky',
  action,
  icon: Icon,
  href,
}: {
  title: string;
  value: string;
  caption: string;
  accent?: 'sky' | 'emerald' | 'amber' | 'rose';
  action?: string;
  icon?: LucideIcon;
  href?: string;
}) {
  const accentClasses: Record<string, string> = {
    sky: 'from-sky-500/10 to-sky-500/0 text-sky-700',
    emerald: 'from-emerald-500/10 to-emerald-500/0 text-emerald-700',
    amber: 'from-amber-500/10 to-amber-500/0 text-amber-700',
    rose: 'from-rose-500/10 to-rose-500/0 text-rose-700',
  };

  const trendMeta: Record<string, { icon: typeof TrendingUp; label: string }> = {
    sky: { icon: TrendingUp, label: 'Improving' },
    emerald: { icon: TrendingUp, label: 'Improving' },
    amber: { icon: Minus, label: 'Watch' },
    rose: { icon: TrendingDown, label: 'Declining' },
  };

  const TrendIcon = trendMeta[accent].icon;

  const cardContent = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
        </div>
        <div className={`rounded-2xl bg-gradient-to-br ${accentClasses[accent]} p-2`}>
          {Icon ? <Icon className="h-4.5 w-4.5" /> : <ArrowUpRight className="h-4 w-4" />}
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-500">{caption}</p>
      <div className="mt-6 flex items-center justify-between gap-3">
        {action ? <p className="text-sm font-semibold text-sky-700">{action}</p> : <span />}
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600">
          <TrendIcon className="h-3.5 w-3.5" />
          {trendMeta[accent].label}
        </span>
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className="group flex h-full min-h-[220px] flex-col rounded-[30px] border border-slate-200/80 bg-white p-6 shadow-[0_20px_55px_rgba(15,23,42,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
        {cardContent}
      </Link>
    );
  }

  return (
    <div className="group flex h-full min-h-[220px] flex-col rounded-[30px] border border-slate-200/80 bg-white p-6 shadow-[0_20px_55px_rgba(15,23,42,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(15,23,42,0.05)]">
      {cardContent}
    </div>
  );
}

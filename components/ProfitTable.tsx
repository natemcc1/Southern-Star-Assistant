'use client';

import { useRouter } from 'next/navigation';
import MetricBadge from './MetricBadge';

const jobs = [
  { name: 'Commercial Fitout', status: 'At Risk', revenue: '$184,500', cost: '$142,000', profit: '$42,500', margin: '23%', tone: 'red' as const, progress: 62 },
  { name: 'Kitchen Renovation', status: 'Healthy', revenue: '$96,200', cost: '$68,100', profit: '$28,100', margin: '29%', tone: 'green' as const, progress: 84 },
  { name: 'Bathroom Upgrade', status: 'Monitor', revenue: '$54,900', cost: '$41,900', profit: '$13,000', margin: '24%', tone: 'orange' as const, progress: 71 },
  { name: 'Leak Detection', status: 'Healthy', revenue: '$32,800', cost: '$23,400', profit: '$9,400', margin: '29%', tone: 'green' as const, progress: 88 },
];

export default function ProfitTable() {
  const router = useRouter();

  return (
    <section className="rounded-[32px] border border-slate-200/80 bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,0.04)] sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-500">Project profitability</p>
          <h3 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">Active jobs overview</h3>
        </div>
        <button className="rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
          Export CSV
        </button>
      </div>

      <div className="mt-6 overflow-hidden rounded-[24px] border border-slate-200/80">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              <tr>
                <th className="px-4 py-3">Job</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Revenue</th>
                <th className="px-4 py-3">Cost</th>
                <th className="px-4 py-3">Profit</th>
                <th className="px-4 py-3">Margin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {jobs.map((job) => (
                <tr
                  key={job.name}
                  className="cursor-pointer text-slate-700 transition hover:bg-slate-50"
                  onClick={() => router.push('/projects/commercial-fitout')}
                >
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    <div className="flex flex-col gap-2">
                      <span>{job.name}</span>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div className="h-1.5 rounded-full bg-sky-500" style={{ width: `${job.progress}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <MetricBadge label={job.status} tone={job.tone === 'red' ? 'red' : job.tone === 'orange' ? 'orange' : 'green'} />
                  </td>
                  <td className="px-4 py-3">{job.revenue}</td>
                  <td className="px-4 py-3">{job.cost}</td>
                  <td className="px-4 py-3">{job.profit}</td>
                  <td className="px-4 py-3">
                    <MetricBadge label={job.margin} tone={job.tone} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

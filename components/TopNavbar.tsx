'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bell, Search, ChevronDown, Sparkles, X } from 'lucide-react';

const notifications = [
  { title: 'Labour over budget', detail: 'Commercial Fitout is running 17% above estimate', unread: true },
  { title: 'Invoice overdue', detail: 'Invoice 1429 is now 11 days past due', unread: true },
  { title: 'Cash flow updated', detail: 'Month-end forecast refreshed this morning', unread: false },
  { title: 'Variation approved', detail: 'A supplier variation for Bathroom Upgrade is now approved', unread: false },
];

const searchIndex = [
  { label: 'Commercial Fitout', path: '/projects/commercial-fitout', category: 'Jobs' },
  { label: 'Cash Flow Overview', path: '/cash-flow', category: 'Reports' },
  { label: 'Invoice Collection', path: '/invoices', category: 'Invoices' },
  { label: 'Blue Mountain Customers', path: '/jobs', category: 'Customers' },
  { label: 'Project Profitability', path: '/projects', category: 'Reports' },
];

export default function TopNavbar() {
  const router = useRouter();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const filteredResults = useMemo(() => {
    const query = searchValue.trim().toLowerCase();
    if (!query) return searchIndex.slice(0, 4);

    return searchIndex.filter((item) => `${item.label} ${item.category}`.toLowerCase().includes(query));
  }, [searchValue]);

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-[30px] border border-slate-200/80 bg-white px-5 py-4 shadow-[0_20px_60px_rgba(15,23,42,0.06)] md:px-6">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-2.5">
            <Sparkles className="h-4 w-4 text-sky-600" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Company</p>
            <button className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-700">
              Blue Mountain Plumbing <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>

        <button
          className="flex flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm text-slate-500 md:max-w-xl"
          onClick={() => setSearchOpen(true)}
        >
          <Search className="h-4 w-4" />
          <span className="w-full text-left text-slate-400">Search jobs, customers or reports</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              className="rounded-2xl border border-slate-200 bg-white p-3 text-slate-600 transition hover:bg-slate-50"
              onClick={() => setNotificationsOpen((open) => !open)}
            >
              <Bell className="h-4 w-4" />
            </button>
            {notifications.some((item) => item.unread) ? <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-sky-500" /> : null}
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-600 font-semibold text-white">N</div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">Nathan</p>
              <p className="text-xs text-slate-500">Director</p>
            </div>
          </div>
        </div>
      </header>

      {notificationsOpen ? (
        <div className="relative z-40">
          <div className="absolute right-0 top-2 min-w-[320px] rounded-[28px] border border-slate-200/80 bg-white p-4 shadow-[0_25px_70px_rgba(15,23,42,0.12)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">Notifications</p>
                <p className="text-sm text-slate-500">Your latest alerts</p>
              </div>
              <button className="rounded-full border border-slate-200 p-2 text-slate-500" onClick={() => setNotificationsOpen(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-2">
              {notifications.map((item) => (
                <div key={item.title} className="rounded-2xl border border-slate-200/80 bg-slate-50 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                      <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
                    </div>
                    {item.unread ? <span className="mt-0.5 h-2.5 w-2.5 rounded-full bg-sky-500" /> : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {searchOpen ? (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/35 px-3 py-10 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[32px] border border-slate-200/80 bg-white p-4 shadow-[0_30px_100px_rgba(15,23,42,0.2)]">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <Search className="h-4 w-4 text-slate-500" />
              <input
                className="w-full bg-transparent outline-none placeholder:text-slate-400"
                placeholder="Search jobs, customers or reports"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                autoFocus
              />
              <button onClick={() => setSearchOpen(false)} className="rounded-full border border-slate-200 p-2 text-slate-500">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-2">
              {filteredResults.map((item) => (
                <button
                  key={item.path}
                  className="flex w-full items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-left transition hover:bg-slate-50"
                  onClick={() => {
                    router.push(item.path);
                    setSearchOpen(false);
                    setSearchValue('');
                  }}
                >
                  <div>
                    <p className="font-semibold text-slate-900">{item.label}</p>
                    <p className="text-sm text-slate-500">{item.category}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600">Open</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

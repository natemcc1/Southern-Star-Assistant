'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isDetailPage = pathname !== '/';

  return (
    <main className="min-h-screen bg-[#040816] px-3 py-3 text-slate-100 sm:px-6 lg:px-8 xl:px-12">
      <div className="mx-auto flex max-w-7xl gap-5 lg:gap-6">
        <Sidebar />
        <div className="flex-1">
          <div className="flex flex-col gap-5 lg:gap-6">
            <TopNavbar />
            <div className={isDetailPage ? 'animate-[fadeIn_250ms_ease-out]' : ''}>{children}</div>
          </div>
        </div>
      </div>
    </main>
  );
}

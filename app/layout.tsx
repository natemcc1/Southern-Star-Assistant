import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Southern Star',
  description: 'A premium AI business assistant dashboard for plumbing operations and profitability insights.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

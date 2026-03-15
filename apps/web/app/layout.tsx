import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'FormBuilder',
  description: 'Production-minded form builder starter',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="mx-auto min-h-screen max-w-7xl px-6 py-8">
          <header className="mb-8 flex items-center justify-between">
            <Link href="/" className="text-2xl font-semibold text-cyan-400">
              FormBuilder
            </Link>
            <nav className="flex gap-4 text-sm text-slate-300">
              <Link href="/builder">Builder</Link>
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/login">Login</Link>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}

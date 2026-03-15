import Link from 'next/link';
import { SocketStatus } from '../components/socket-status';

export default function HomePage() {
  return (
    <main className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="card space-y-4">
          <SocketStatus />
          <h1 className="text-4xl font-bold">Build dynamic forms with a sane production starter.</h1>
          <p className="max-w-2xl text-slate-300">
            Next.js frontend, NestJS API, PostgreSQL + MongoDB services, JWT auth scaffold, Socket.io,
            analytics, Docker, and Kubernetes manifests.
          </p>
          <div className="flex gap-3">
            <Link href="/builder" className="button">
              Open builder
            </Link>
            <Link href="/forms/onboarding" className="rounded-lg border border-slate-700 px-4 py-2">
              View example form
            </Link>
          </div>
        </div>
        <div className="card">
          <h2 className="mb-3 text-xl font-semibold">Included starter pieces</h2>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>• Monorepo with shared types + form engine</li>
            <li>• Conditional field visibility starter</li>
            <li>• Auth + OAuth provider placeholders</li>
            <li>• REST endpoints for forms, auth, analytics</li>
            <li>• Local infra via Docker Compose</li>
          </ul>
        </div>
      </section>
    </main>
  );
}

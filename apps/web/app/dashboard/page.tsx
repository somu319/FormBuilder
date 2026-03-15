import { AnalyticsChart } from '../../components/analytics-chart';

export default function DashboardPage() {
  return (
    <main className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <AnalyticsChart />
      <section className="card">
        <h2 className="mb-3 text-xl font-semibold">Operational notes</h2>
        <ul className="space-y-2 text-sm text-slate-300">
          <li>• Hook this page to GET /api/analytics/forms/:id</li>
          <li>• Stream live submission events over Socket.io</li>
          <li>• Extend charts with completion and abandonment metrics</li>
        </ul>
      </section>
    </main>
  );
}

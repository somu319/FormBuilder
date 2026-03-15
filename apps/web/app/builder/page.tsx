import { BuilderCanvas } from '../../components/builder-canvas';

export default function BuilderPage() {
  return (
    <main className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Form builder</h1>
        <p className="text-slate-400">Scaffolded builder surface with room for drag-and-drop wiring.</p>
      </div>
      <BuilderCanvas />
    </main>
  );
}

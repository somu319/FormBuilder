export function BuilderCanvas() {
  const blocks = [
    'Text input',
    'Email input',
    'Select',
    'Textarea',
    'Checkbox',
    'Conditional group',
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
      <aside className="card">
        <h3 className="mb-4 text-lg font-semibold">Drag-and-drop placeholder</h3>
        <div className="space-y-3">
          {blocks.map((block) => (
            <div key={block} className="rounded-xl border border-dashed border-slate-700 p-3 text-sm text-slate-300">
              {block}
            </div>
          ))}
        </div>
      </aside>
      <section className="card min-h-[420px] border-dashed border-slate-700">
        <h3 className="mb-3 text-lg font-semibold">Canvas</h3>
        <p className="text-sm text-slate-400">
          This scaffold leaves room for dnd-kit / react-beautiful-dnd integration. The data model is ready
          to evolve into persisted builder blocks and sortable sections.
        </p>
      </section>
    </div>
  );
}

'use client';

import { getVisibleFields } from '@formbuilder/form-engine';
import { FormSchema } from '@formbuilder/shared-types';
import { useMemo, useState } from 'react';

export function FormRenderer({ schema }: { schema: FormSchema }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const visibleFields = useMemo(() => getVisibleFields(schema.fields, values), [schema.fields, values]);

  return (
    <form className="card space-y-4">
      <div>
        <h2 className="text-xl font-semibold">{schema.name}</h2>
        <p className="text-sm text-slate-400">{schema.description}</p>
      </div>
      {visibleFields.map((field) => (
        <label key={field.id} className="block space-y-2">
          <span className="text-sm font-medium">{field.label}</span>
          {field.type === 'textarea' ? (
            <textarea
              className="input min-h-28"
              placeholder={field.placeholder}
              value={values[field.id] ?? ''}
              onChange={(event) => setValues((current) => ({ ...current, [field.id]: event.target.value }))}
            />
          ) : field.type === 'select' ? (
            <select
              className="input"
              value={values[field.id] ?? ''}
              onChange={(event) => setValues((current) => ({ ...current, [field.id]: event.target.value }))}
            >
              <option value="">Choose one</option>
              {field.options?.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <input
              className="input"
              type={field.type === 'number' ? 'number' : 'text'}
              placeholder={field.placeholder}
              value={values[field.id] ?? ''}
              onChange={(event) => setValues((current) => ({ ...current, [field.id]: event.target.value }))}
            />
          )}
        </label>
      ))}
      <div className="rounded-lg bg-slate-950 p-4 text-xs text-slate-400">
        <pre>{JSON.stringify(values, null, 2)}</pre>
      </div>
      <button type="button" className="button">
        Submit scaffold
      </button>
    </form>
  );
}

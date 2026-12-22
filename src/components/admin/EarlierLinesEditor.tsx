'use client';

import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';

export type EarlierLineDraft = {
  title: string;
  company: string;
  period?: string;
};

function moveItem<T>(items: T[], from: number, to: number): T[] {
  if (to < 0 || to >= items.length) return items;
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export function EarlierLinesEditor({
  lines,
  onChange,
}: {
  lines: EarlierLineDraft[];
  onChange: (lines: EarlierLineDraft[]) => void;
}) {
  function update(index: number, patch: Partial<EarlierLineDraft>) {
    onChange(lines.map((line, i) => (i === index ? { ...line, ...patch } : line)));
  }

  function remove(index: number) {
    onChange(lines.filter((_, i) => i !== index));
  }

  function add() {
    onChange([...lines, { title: '', company: '', period: '' }]);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-pine-800">Earlier jobs</p>
          <p className="mt-0.5 text-xs text-ink-muted">
            These show as a compact list on the resume page. Newest first.
          </p>
        </div>
        <button
          type="button"
          onClick={add}
          className="inline-flex items-center gap-1 rounded-lg border border-pine-200 px-3 py-1.5 text-xs font-medium text-pine-800 hover:bg-pine-50"
        >
          <Plus size={14} /> Add job
        </button>
      </div>

      {lines.length === 0 ? (
        <p className="rounded-lg border border-dashed border-pine-200 bg-pine-50/50 px-3 py-4 text-xs text-ink-muted">
          No earlier jobs yet. Add one to show it on the resume page.
        </p>
      ) : (
        <ul className="space-y-3">
          {lines.map((line, index) => (
            <li key={index} className="rounded-xl border border-pine-200 bg-pine-50/40 p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-pine-700">
                  Job {index + 1}
                </p>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => onChange(moveItem(lines, index, index - 1))}
                    disabled={index === 0}
                    className="rounded-lg border border-pine-200 p-1.5 text-pine-700 hover:bg-pine-50 disabled:opacity-30"
                    aria-label={`Move earlier job ${index + 1} up`}
                  >
                    <ChevronUp size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChange(moveItem(lines, index, index + 1))}
                    disabled={index === lines.length - 1}
                    className="rounded-lg border border-pine-200 p-1.5 text-pine-700 hover:bg-pine-50 disabled:opacity-30"
                    aria-label={`Move earlier job ${index + 1} down`}
                  >
                    <ChevronDown size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="rounded-lg border border-pine-200 p-1.5 text-red-600 hover:bg-red-50"
                    aria-label={`Remove earlier job ${index + 1}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-pine-800">Title</label>
                  <input
                    type="text"
                    value={line.title}
                    onChange={(e) => update(index, { title: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-pine-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pine-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-pine-800">Company</label>
                  <input
                    type="text"
                    value={line.company}
                    onChange={(e) => update(index, { company: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-pine-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pine-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-pine-800">Period</label>
                  <input
                    type="text"
                    value={line.period ?? ''}
                    onChange={(e) => update(index, { period: e.target.value })}
                    placeholder="2018 to 2020"
                    className="mt-1 w-full rounded-lg border border-pine-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pine-300"
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

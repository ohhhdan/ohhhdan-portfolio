'use client';

import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';

interface BulletListInputProps {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  hint?: string;
}

function moveItem(values: string[], from: number, to: number): string[] {
  if (to < 0 || to >= values.length) return values;
  const next = [...values];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export default function BulletListInput({
  label,
  values,
  onChange,
  placeholder = 'Write a bullet',
  hint,
}: BulletListInputProps) {
  function update(index: number, value: string) {
    onChange(values.map((item, i) => (i === index ? value : item)));
  }

  function remove(index: number) {
    onChange(values.filter((_, i) => i !== index));
  }

  function add() {
    onChange([...values, '']);
  }

  return (
    <div>
      <div className="mb-1.5 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-pine-800">{label}</p>
          {hint ? <p className="mt-0.5 text-xs text-ink-muted">{hint}</p> : null}
        </div>
        <button
          type="button"
          onClick={add}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-pine-200 px-3 py-1.5 text-xs font-medium text-pine-800 hover:bg-pine-50"
        >
          <Plus size={14} /> Add bullet
        </button>
      </div>

      {values.length === 0 ? (
        <p className="rounded-lg border border-dashed border-pine-200 bg-pine-50/50 px-3 py-4 text-xs text-ink-muted">
          No bullets yet. Add one to start writing.
        </p>
      ) : (
        <ul className="space-y-2">
          {values.map((value, index) => (
            <li key={index} className="flex items-start gap-2">
              <textarea
                value={value}
                onChange={(e) => update(index, e.target.value)}
                placeholder={placeholder}
                rows={2}
                aria-label={`${label} ${index + 1}`}
                className="min-h-[3.25rem] w-full rounded-lg border border-pine-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pine-300"
              />
              <div className="flex shrink-0 flex-col gap-1">
                <button
                  type="button"
                  onClick={() => onChange(moveItem(values, index, index - 1))}
                  disabled={index === 0}
                  className="rounded-lg border border-pine-200 p-1.5 text-pine-700 hover:bg-pine-50 disabled:opacity-30"
                  aria-label={`Move ${label.toLowerCase()} ${index + 1} up`}
                >
                  <ChevronUp size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => onChange(moveItem(values, index, index + 1))}
                  disabled={index === values.length - 1}
                  className="rounded-lg border border-pine-200 p-1.5 text-pine-700 hover:bg-pine-50 disabled:opacity-30"
                  aria-label={`Move ${label.toLowerCase()} ${index + 1} down`}
                >
                  <ChevronDown size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="rounded-lg border border-pine-200 p-1.5 text-red-600 hover:bg-red-50"
                  aria-label={`Remove ${label.toLowerCase()} ${index + 1}`}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

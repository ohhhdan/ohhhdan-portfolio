'use client';

import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';
import BulletListInput from './BulletListInput';

export type RoleDraft = {
  title: string;
  period: string;
  description?: string;
  highlights: string[];
  presentationLabel?: string;
  presentationUrl?: string;
};

function moveItem<T>(items: T[], from: number, to: number): T[] {
  if (to < 0 || to >= items.length) return items;
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export function ExperienceRolesEditor({
  roles,
  onChange,
}: {
  roles: RoleDraft[];
  onChange: (roles: RoleDraft[]) => void;
}) {
  function update(index: number, patch: Partial<RoleDraft>) {
    onChange(roles.map((role, i) => (i === index ? { ...role, ...patch } : role)));
  }

  function remove(index: number) {
    onChange(roles.filter((_, i) => i !== index));
  }

  function add() {
    onChange([
      ...roles,
      { title: '', period: '', description: '', highlights: [] },
    ]);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-pine-800">Roles at this company</p>
          <p className="mt-0.5 text-xs text-ink-muted">
            Newest first. These show as separate blocks on the resume page. Leave empty for a single-title job.
          </p>
        </div>
        <button
          type="button"
          onClick={add}
          className="inline-flex items-center gap-1 rounded-lg border border-pine-200 px-3 py-1.5 text-xs font-medium text-pine-800 hover:bg-pine-50"
        >
          <Plus size={14} /> Add role
        </button>
      </div>

      {roles.length === 0 ? (
        <p className="rounded-lg border border-dashed border-pine-200 bg-pine-50/50 px-3 py-4 text-xs text-ink-muted">
          No nested roles. Top-level title, description, and highlights will be used instead.
        </p>
      ) : (
        <ul className="space-y-4">
          {roles.map((role, index) => (
            <li key={index} className="rounded-xl border border-pine-200 bg-pine-50/40 p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-pine-700">
                  Role {index + 1}
                </p>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => onChange(moveItem(roles, index, index - 1))}
                    disabled={index === 0}
                    className="rounded-lg border border-pine-200 p-1.5 text-pine-700 hover:bg-pine-50 disabled:opacity-30"
                    aria-label={`Move role ${index + 1} up`}
                  >
                    <ChevronUp size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChange(moveItem(roles, index, index + 1))}
                    disabled={index === roles.length - 1}
                    className="rounded-lg border border-pine-200 p-1.5 text-pine-700 hover:bg-pine-50 disabled:opacity-30"
                    aria-label={`Move role ${index + 1} down`}
                  >
                    <ChevronDown size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="rounded-lg border border-pine-200 p-1.5 text-red-600 hover:bg-red-50"
                    aria-label={`Remove role ${index + 1}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-pine-800">Title</label>
                  <input
                    type="text"
                    value={role.title}
                    onChange={(e) => update(index, { title: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-pine-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pine-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-pine-800">Period</label>
                  <input
                    type="text"
                    value={role.period}
                    onChange={(e) => update(index, { period: e.target.value })}
                    placeholder="April 2026 to present"
                    className="mt-1 w-full rounded-lg border border-pine-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pine-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-pine-800">Description</label>
                  <textarea
                    value={role.description ?? ''}
                    onChange={(e) => update(index, { description: e.target.value })}
                    rows={3}
                    className="mt-1 w-full rounded-lg border border-pine-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pine-300"
                  />
                </div>
                <BulletListInput
                  label="Highlights"
                  values={role.highlights ?? []}
                  onChange={(highlights) => update(index, { highlights })}
                  placeholder="Write a highlight"
                  hint="Edit a bullet in place. Use the arrows to change the order."
                />
                <div>
                  <label className="block text-sm font-medium text-pine-800">Media link label</label>
                  <input
                    type="text"
                    value={role.presentationLabel ?? ''}
                    onChange={(e) => update(index, { presentationLabel: e.target.value })}
                    placeholder='Watch "Next Generation Learning"'
                    className="mt-1 w-full rounded-lg border border-pine-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pine-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-pine-800">Media URL</label>
                  <input
                    type="text"
                    value={role.presentationUrl ?? ''}
                    onChange={(e) => update(index, { presentationUrl: e.target.value })}
                    placeholder="https://…"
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

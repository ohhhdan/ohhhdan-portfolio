'use client';

import { useCallback, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronDown, ChevronUp, Plus, Pencil, Trash2 } from 'lucide-react';
import {
  COLLECTION_FIELDS,
  COLLECTION_LABELS,
  COLLECTIONS,
  getItemLabel,
} from '@/lib/cms/fields';
import ItemForm from '@/components/admin/ItemForm';
import { PortfolioLayoutForm } from '@/components/admin/PortfolioLayoutForm';
import { cmsErrorFromResponse } from '@/lib/admin/fetch-cms';

type Item = Record<string, unknown> & { id: string };

function moveItem<T>(items: T[], from: number, to: number): T[] {
  if (to < 0 || to >= items.length) return items;
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

function itemIsFeatured(item: Item): boolean {
  return item.featured === true || item.featured === 'true';
}

export default function CollectionAdminPage() {
  const params = useParams();
  const router = useRouter();
  const collection = params.collection as string;
  const label = COLLECTION_LABELS[collection] ?? collection;
  const fields = COLLECTION_FIELDS[collection] ?? [];

  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Item | null | 'new'>(null);
  const [err, setErr] = useState('');
  const [ordering, setOrdering] = useState(false);

  const load = useCallback(() => {
    if (!COLLECTIONS.includes(collection)) {
      setErr('Unknown collection');
      setLoading(false);
      return;
    }
    setLoading(true);
    setErr('');
    void (async () => {
      try {
        const res = await fetch(`/api/cms/${collection}`, { credentials: 'include' });
        if (!res.ok) {
          setErr(await cmsErrorFromResponse(res, 'Failed to load list'));
          setItems([]);
          return;
        }
        const data: unknown = await res.json();
        setItems(Array.isArray(data) ? (data as Item[]) : []);
      } catch {
        setErr('Could not reach the server. Check that the app is running.');
        setItems([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [collection]);

  useEffect(() => {
    load();
  }, [load]);

  async function remove(id: string) {
    if (!confirm('Delete this item?')) return;
    setErr('');
    const res = await fetch(`/api/cms/${collection}/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (res.ok) load();
    else setErr(await cmsErrorFromResponse(res, 'Delete failed'));
  }

  async function save(data: Record<string, unknown>) {
    if (editing === 'new') {
      const res = await fetch(`/api/cms/${collection}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(await cmsErrorFromResponse(res, 'Create failed'));
    } else if (editing && typeof editing === 'object') {
      const res = await fetch(`/api/cms/${collection}/${editing.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(await cmsErrorFromResponse(res, 'Update failed'));
    }
    setEditing(null);
    load();
    router.refresh();
  }

  async function saveProjectOrder(nextItems: Item[]) {
    const featuredIds = nextItems.filter((item) => itemIsFeatured(item)).map((item) => item.id);
    const earlierIds = nextItems.filter((item) => !itemIsFeatured(item)).map((item) => item.id);
    setOrdering(true);
    setErr('');
    try {
      const res = await fetch('/api/cms/project-order', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ featuredIds, earlierIds }),
      });
      if (!res.ok) throw new Error(await cmsErrorFromResponse(res, 'Could not save project order'));
      const data: unknown = await res.json();
      setItems(Array.isArray(data) ? (data as Item[]) : nextItems);
      router.refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Could not save project order');
      load();
    } finally {
      setOrdering(false);
    }
  }

  async function moveProject(id: string, direction: -1 | 1) {
    const featured = items.filter((item) => itemIsFeatured(item));
    const earlier = items.filter((item) => !itemIsFeatured(item));
    const inFeatured = featured.some((item) => item.id === id);
    const group = inFeatured ? featured : earlier;
    const index = group.findIndex((item) => item.id === id);
    const moved = moveItem(group, index, index + direction);
    const next = inFeatured ? [...moved, ...earlier] : [...featured, ...moved];
    setItems(next);
    await saveProjectOrder(next);
  }

  async function moveProjectSection(id: string, featured: boolean) {
    const next = items.map((item) => (item.id === id ? { ...item, featured } : item));
    const ordered = [
      ...next.filter((item) => itemIsFeatured(item)),
      ...next.filter((item) => !itemIsFeatured(item)),
    ];
    setItems(ordered);
    await saveProjectOrder(ordered);
  }

  async function toggleWide(id: string) {
    const item = items.find((entry) => entry.id === id);
    if (!item) return;
    setErr('');
    const res = await fetch(`/api/cms/projects/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ ...item, wide: !item.wide }),
    });
    if (!res.ok) {
      setErr(await cmsErrorFromResponse(res, 'Could not update card width'));
      return;
    }
    load();
    router.refresh();
  }

  if (!COLLECTIONS.includes(collection)) {
    return <p className="text-red-600">Invalid collection.</p>;
  }

  if (editing) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setEditing(null)}
          className="mb-4 text-sm text-pine-600 hover:text-pine-500"
        >
          ← Back to list
        </button>
        <h1 className="mb-6 text-xl font-semibold text-pine-900">
          {editing === 'new' ? `New ${label}` : `Edit ${label}`}
        </h1>
        <ItemForm
          collection={collection}
          fields={fields}
          initial={editing === 'new' ? null : editing}
          onSave={save}
          onCancel={() => setEditing(null)}
        />
      </div>
    );
  }

  const featuredItems = collection === 'projects' ? items.filter((item) => itemIsFeatured(item)) : [];
  const earlierItems = collection === 'projects' ? items.filter((item) => !itemIsFeatured(item)) : [];

  function renderProjectRow(item: Item, index: number, group: Item[], featured: boolean) {
    return (
      <li
        key={item.id}
        className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-pine-200 bg-white px-4 py-3 shadow-sm"
      >
        <div>
          <p className="text-sm font-medium text-pine-900">{getItemLabel(collection, item)}</p>
          <p className="mt-0.5 text-xs text-ink-muted">
            {featured ? 'Featured' : 'Earlier'}
            {item.wide ? ' · Full width' : ''}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={ordering || index === 0}
            onClick={() => void moveProject(item.id, -1)}
            className="rounded-lg border border-pine-200 p-2 text-pine-700 hover:bg-pine-50 disabled:opacity-30"
            aria-label={`Move ${getItemLabel(collection, item)} up`}
          >
            <ChevronUp size={16} />
          </button>
          <button
            type="button"
            disabled={ordering || index === group.length - 1}
            onClick={() => void moveProject(item.id, 1)}
            className="rounded-lg border border-pine-200 p-2 text-pine-700 hover:bg-pine-50 disabled:opacity-30"
            aria-label={`Move ${getItemLabel(collection, item)} down`}
          >
            <ChevronDown size={16} />
          </button>
          <button
            type="button"
            disabled={ordering}
            onClick={() => void moveProjectSection(item.id, !featured)}
            className="rounded-lg border border-pine-200 px-2 py-1 text-xs text-pine-700 hover:bg-pine-50 disabled:opacity-50"
          >
            {featured ? 'Move to earlier' : 'Move to featured'}
          </button>
          <button
            type="button"
            disabled={ordering}
            onClick={() => void toggleWide(item.id)}
            className="rounded-lg border border-pine-200 px-2 py-1 text-xs text-pine-700 hover:bg-pine-50 disabled:opacity-50"
          >
            {item.wide ? 'Normal width' : 'Full width'}
          </button>
          {typeof item.slug === 'string' ? (
            <Link
              href={`/work/${item.slug}`}
              className="rounded-lg border border-pine-200 px-2 py-1 text-xs text-pine-700 hover:bg-pine-50"
              target="_blank"
            >
              View
            </Link>
          ) : null}
          <button
            type="button"
            onClick={() => setEditing(item)}
            className="rounded-lg border border-pine-200 p-2 text-pine-700 hover:bg-pine-50"
            aria-label="Edit"
          >
            <Pencil size={16} />
          </button>
          <button
            type="button"
            onClick={() => void remove(item.id)}
            className="rounded-lg border border-pine-200 p-2 text-red-600 hover:bg-red-50"
            aria-label="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </li>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-semibold text-pine-900">{label}</h1>
        <div className="flex flex-wrap gap-2">
          {collection === 'projects' ? (
            <Link
              href="/work"
              target="_blank"
              className="rounded-lg border border-pine-200 px-3 py-2 text-sm text-pine-800 hover:bg-pine-50"
            >
              View Work page
            </Link>
          ) : null}
          <button
            type="button"
            onClick={() => setEditing('new')}
            className="inline-flex items-center gap-2 rounded-lg bg-pine-600 px-4 py-2 text-sm font-medium text-white hover:bg-pine-500"
          >
            <Plus size={18} /> Add
          </button>
        </div>
      </div>
      {collection === 'projects' ? <PortfolioLayoutForm /> : null}
      {err ? <p className="whitespace-pre-line text-sm text-red-600">{err}</p> : null}
      {loading ? (
        <p className="text-sm text-ink-muted">Loading…</p>
      ) : items.length === 0 && !err ? (
        <div className="rounded-xl border border-dashed border-pine-300 bg-white px-6 py-10 text-center">
          <p className="text-sm font-medium text-pine-800">No entries yet</p>
          <p className="mt-2 text-sm text-ink-muted">
            Use <strong>Add</strong> to create one. It's the same idea as a new post in WordPress.
          </p>
        </div>
      ) : collection === 'projects' ? (
        <div className="space-y-8">
          <section>
            <h2 className="mb-3 text-sm font-semibold text-pine-900">Featured</h2>
            <p className="mb-3 text-xs text-ink-muted">
              This order is used on the homepage and the Work page. Use the arrows to change it.
            </p>
            {featuredItems.length ? (
              <ul className="space-y-2">
                {featuredItems.map((item, index) => renderProjectRow(item, index, featuredItems, true))}
              </ul>
            ) : (
              <p className="text-sm text-ink-muted">No featured projects yet.</p>
            )}
          </section>
          <section>
            <h2 className="mb-3 text-sm font-semibold text-pine-900">Earlier and independent work</h2>
            {earlierItems.length ? (
              <ul className="space-y-2">
                {earlierItems.map((item, index) => renderProjectRow(item, index, earlierItems, false))}
              </ul>
            ) : (
              <p className="text-sm text-ink-muted">No earlier projects yet.</p>
            )}
          </section>
        </div>
      ) : (
        <ul className="space-y-2">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between rounded-lg border border-pine-200 bg-white px-4 py-3 shadow-sm"
            >
              <span className="text-sm font-medium text-pine-900">
                {collection === 'experience'
                  ? [item.company, item.title, item.period].filter((part) => String(part ?? '').trim()).join(' · ')
                  : getItemLabel(collection, item)}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(item)}
                  className="rounded-lg border border-pine-200 p-2 text-pine-700 hover:bg-pine-50"
                  aria-label="Edit"
                >
                  <Pencil size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => void remove(item.id)}
                  className="rounded-lg border border-pine-200 p-2 text-red-600 hover:bg-red-50"
                  aria-label="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import type { WorkPageSettings } from '@/lib/cms/types';
import { DEFAULT_WORK_PAGE } from '@/lib/cms/work-page';
import { cmsErrorFromResponse } from '@/lib/admin/fetch-cms';

export function PortfolioLayoutForm() {
  const [form, setForm] = useState<WorkPageSettings>(DEFAULT_WORK_PAGE);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch('/api/cms/work-page', { credentials: 'include' });
        if (!res.ok) {
          setError(await cmsErrorFromResponse(res, 'Failed to load Portfolio page settings'));
          return;
        }
        setForm((await res.json()) as WorkPageSettings);
      } catch {
        setError('Could not reach the server.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  function set<K extends keyof WorkPageSettings>(key: K, value: WorkPageSettings[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setSaved(false);
  }

  async function save() {
    setSaving(true);
    setError('');
    try {
      const res = await fetch('/api/cms/work-page', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(await cmsErrorFromResponse(res, 'Save failed'));
      setForm((await res.json()) as WorkPageSettings);
      setSaved(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="text-sm text-ink-muted">Loading page layout…</p>;
  }

  return (
    <section className="mb-8 rounded-xl border border-pine-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-pine-900">Portfolio page layout</h2>
          <p className="mt-1 text-xs text-ink-muted">
            These settings control the Work page headings, intro, and grid.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void save()}
          disabled={saving}
          className="rounded-lg bg-pine-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-pine-500 disabled:opacity-50"
        >
          {saved ? 'Saved' : saving ? 'Saving…' : 'Save layout'}
        </button>
      </div>

      {error ? <p className="mb-3 whitespace-pre-line text-sm text-red-600">{error}</p> : null}

      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-pine-800">Intro</label>
          <textarea
            value={form.intro}
            onChange={(e) => set('intro', e.target.value)}
            rows={2}
            className="mt-1 w-full rounded-lg border border-pine-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pine-300"
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-pine-800">Featured heading</label>
            <input
              type="text"
              value={form.featuredHeading}
              onChange={(e) => set('featuredHeading', e.target.value)}
              className="mt-1 w-full rounded-lg border border-pine-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pine-300"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-pine-800">Earlier heading</label>
            <input
              type="text"
              value={form.earlierHeading}
              onChange={(e) => set('earlierHeading', e.target.value)}
              className="mt-1 w-full rounded-lg border border-pine-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pine-300"
            />
          </div>
        </div>
        <fieldset>
          <legend className="text-sm font-medium text-pine-800">Grid</legend>
          <div className="mt-2 flex flex-wrap gap-4 text-sm text-pine-800">
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="portfolio-columns"
                checked={form.columns === 2}
                onChange={() => set('columns', 2)}
              />
              Two columns
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="portfolio-columns"
                checked={form.columns === 1}
                onChange={() => set('columns', 1)}
              />
              One column
            </label>
          </div>
        </fieldset>
      </div>
    </section>
  );
}

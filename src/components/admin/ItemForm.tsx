'use client';

import { useState } from 'react';
import type { FieldDef } from '@/lib/cms/fields';
import StringArrayInput from './StringArrayInput';
import BulletListInput from './BulletListInput';
import { ExperienceRolesEditor, type RoleDraft } from './ExperienceRolesEditor';
import { EarlierLinesEditor, type EarlierLineDraft } from './EarlierLinesEditor';

type Item = Record<string, unknown>;

interface ItemFormProps {
  collection: string;
  fields: FieldDef[];
  initial: Item | null;
  onSave: (data: Record<string, unknown>) => Promise<void>;
  onCancel: () => void;
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.map((item) => String(item ?? '')) : [];
}

function cleanBullets(value: unknown): string[] {
  return asStringArray(value)
    .map((item) => item.trim())
    .filter(Boolean);
}

function isEarlierExperience(item: Item): boolean {
  return Array.isArray(item.lines);
}

export default function ItemForm({ collection, fields, initial, onSave, onCancel }: ItemFormProps) {
  const [data, setData] = useState<Item>(() => {
    if (!initial) {
      const empty: Item = { sortOrder: 0 };
      if (collection === 'projects') {
        empty.links = [];
        empty._linksJson = '[]';
        empty.scormPackageId = '';
        empty.slug = '';
        empty.title = '';
        empty.client = '';
        empty.summary = '';
        empty.featured = false;
        empty.wide = false;
        empty.technologies = [];
      } else if (collection === 'skills') {
        empty.skills = [];
      } else if (collection === 'experience') {
        empty.highlights = [];
        empty.roles = [];
      }
      return empty;
    }
    const base = { ...initial };
    if (collection === 'projects') {
      if (!base.links) base.links = [];
      base._linksJson = JSON.stringify(base.links ?? [], null, 2);
      if (base.scormPackageId == null) base.scormPackageId = '';
      if (base.wide == null) base.wide = false;
    }
    if (collection === 'experience') {
      if (!Array.isArray(base.highlights)) base.highlights = [];
      if (Array.isArray(base.lines)) {
        base.lines = (base.lines as EarlierLineDraft[]).map((line) => ({
          title: String(line?.title ?? ''),
          company: String(line?.company ?? ''),
          period: String(line?.period ?? ''),
        }));
      } else if (!Array.isArray(base.roles)) {
        base.roles = [];
      }
    }
    return base;
  });
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');
  const earlierExperience = collection === 'experience' && isEarlierExperience(data);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr('');
    setSaving(true);
    try {
      const out = { ...data };
      if (collection === 'projects') {
        delete out._linksJson;
        try {
          out.links = JSON.parse(String(data._linksJson ?? '[]'));
        } catch {
          setErr('Links must be a valid list in the expected format (label, href, and optional kind per item).');
          setSaving(false);
          return;
        }
        const sid = String(out.scormPackageId ?? '').trim();
        out.scormPackageId = sid === '' ? null : sid;
        out.featured = Boolean(out.featured);
        out.wide = Boolean(out.wide);
      }
      if (collection === 'experience') {
        out.highlights = cleanBullets(out.highlights);
        if (Array.isArray(out.roles)) {
          const roles = (out.roles as RoleDraft[])
            .map((role) => {
              const cleaned: RoleDraft = {
                title: String(role.title ?? '').trim(),
                period: String(role.period ?? '').trim(),
                description: String(role.description ?? '').trim(),
                highlights: cleanBullets(role.highlights),
              };
              const presentationLabel = String(role.presentationLabel ?? '').trim();
              const presentationUrl = String(role.presentationUrl ?? '').trim();
              if (presentationLabel) cleaned.presentationLabel = presentationLabel;
              if (presentationUrl) cleaned.presentationUrl = presentationUrl;
              return cleaned;
            })
            .filter((role) => role.title || role.period || role.description || role.highlights.length);
          if (roles.length > 0) out.roles = roles;
          else delete out.roles;
        }
        if (Array.isArray(out.lines)) {
          out.lines = (out.lines as EarlierLineDraft[])
            .map((line) => ({
              title: String(line.title ?? '').trim(),
              company: String(line.company ?? '').trim(),
              period: String(line.period ?? '').trim(),
            }))
            .filter((line) => line.title || line.company);
        }
      }
      await onSave(out);
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  function setField(key: string, value: unknown) {
    setData((d) => ({ ...d, [key]: value }));
  }

  const hasNestedRoles = Array.isArray(data.roles) && (data.roles as RoleDraft[]).length > 0;
  const visibleFields = earlierExperience
    ? fields.filter((field) => field.key === 'title' || field.key === 'period')
    : fields.filter((field) => {
        if (collection !== 'experience') return true;
        if (!hasNestedRoles) return true;
        return field.key !== 'roleProgression' && field.key !== 'highlights';
      });

  function fieldLabel(field: FieldDef): string {
    if (collection !== 'experience') return field.label;
    if (field.key === 'description') return hasNestedRoles ? 'Company overview' : 'Description';
    return field.label;
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-xl border border-pine-200 bg-white p-6 shadow-sm">
      {visibleFields.map((field) => {
        if (field.type === 'text') {
          return (
            <div key={field.key}>
              <label className="block text-sm font-medium text-pine-800">{fieldLabel(field)}</label>
              <input
                type="text"
                required={field.required}
                value={String(data[field.key] ?? '')}
                onChange={(e) => setField(field.key, e.target.value)}
                placeholder={field.placeholder}
                className="mt-1 w-full rounded-lg border border-pine-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pine-300"
              />
            </div>
          );
        }
        if (field.type === 'textarea') {
          return (
            <div key={field.key}>
              <label className="block text-sm font-medium text-pine-800">{fieldLabel(field)}</label>
              <textarea
                value={String(data[field.key] ?? '')}
                onChange={(e) => setField(field.key, e.target.value)}
                placeholder={field.placeholder}
                rows={field.key === 'description' || field.key === 'summary' ? 6 : 3}
                className="mt-1 w-full rounded-lg border border-pine-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-pine-300"
              />
            </div>
          );
        }
        if (field.type === 'string-array') {
          return (
            <StringArrayInput
              key={field.key}
              label={field.label}
              values={(data[field.key] as string[]) ?? []}
              onChange={(v) => setField(field.key, v)}
              placeholder={field.placeholder}
            />
          );
        }
        if (field.type === 'bullet-list') {
          return (
            <BulletListInput
              key={field.key}
              label={field.label}
              values={asStringArray(data[field.key])}
              onChange={(v) => setField(field.key, v)}
              placeholder={field.placeholder}
              hint={field.hint}
            />
          );
        }
        if (field.type === 'boolean') {
          return (
            <label key={field.key} className="flex items-start gap-3 text-sm text-pine-800">
              <input
                type="checkbox"
                checked={Boolean(data[field.key])}
                onChange={(e) => setField(field.key, e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-pine-300 text-pine-600 focus:ring-pine-300"
              />
              <span>
                <span className="font-medium">{field.label}</span>
                {field.hint ? <span className="mt-0.5 block text-xs text-ink-muted">{field.hint}</span> : null}
              </span>
            </label>
          );
        }
        return null;
      })}

      {collection === 'projects' ? (
        <div>
          <label className="block text-sm font-medium text-pine-800">Links</label>
          <p className="mt-0.5 text-xs text-ink-muted">
            JSON array: label, href, optional kind (external, video, articulate). Add{' '}
            <code className="rounded bg-pine-100 px-0.5">&quot;embedOnSite&quot;: true</code> on an{' '}
            <strong>https</strong> hosted HTML sample to show an in-page player on the public project page.
          </p>
          <textarea
            value={String(data._linksJson ?? '[]')}
            onChange={(e) => setField('_linksJson', e.target.value)}
            rows={8}
            className="mt-1 w-full rounded-lg border border-pine-200 px-3 py-2 font-mono text-xs outline-none focus:ring-2 focus:ring-pine-300"
          />
        </div>
      ) : null}

      {collection === 'experience' && earlierExperience ? (
        <EarlierLinesEditor
          lines={(data.lines as EarlierLineDraft[]) ?? []}
          onChange={(lines) => setField('lines', lines)}
        />
      ) : null}

      {collection === 'experience' && !earlierExperience ? (
        <ExperienceRolesEditor
          roles={(data.roles as RoleDraft[]) ?? []}
          onChange={(roles) => setField('roles', roles)}
        />
      ) : null}

      {err ? <p className="text-sm text-red-600">{err}</p> : null}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-pine-600 px-4 py-2 text-sm font-medium text-white hover:bg-pine-500 disabled:opacity-50"
        >
          {saving ? 'Saving…' : 'Save'}
        </button>
        <button type="button" onClick={onCancel} className="rounded-lg border border-pine-200 px-4 py-2 text-sm text-pine-800">
          Cancel
        </button>
      </div>
    </form>
  );
}

'use client';

import { useMemo, useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import type { Project } from '@/lib/cms/types';
import { buildProjectSamples, getFirstEmbeddableSampleIndex } from '@/lib/playback';
import { SampleViewerModal } from './SampleViewerModal';

const LINK_CLASS =
  'inline-flex items-center gap-2 text-sm font-semibold text-forest underline decoration-mint/60 underline-offset-4 transition hover:text-pine-700';
const PRIMARY_CLASS =
  'inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-pine-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint';

/** Opens the interactive sample (lightbox or external). `primary` renders a pill button and hides itself when there is no sample. */
export function ViewSampleButton({
  project,
  hasLocalScorm,
  variant = 'link',
}: {
  project: Project;
  hasLocalScorm: boolean;
  variant?: 'link' | 'primary';
}) {
  const [open, setOpen] = useState(false);
  const samples = useMemo(
    () => buildProjectSamples(project, hasLocalScorm),
    [project, hasLocalScorm],
  );
  const launchIndex = useMemo(() => getFirstEmbeddableSampleIndex(samples), [samples]);
  const primary = variant === 'primary';
  const className = primary ? PRIMARY_CLASS : LINK_CLASS;
  const label = primary ? 'Try it' : 'View sample';

  if (samples.length === 0) {
    if (primary) return null;
    return (
      <p className="text-sm text-ink-muted">
        {project.sampleNote?.trim() || 'Sample available on request.'}
      </p>
    );
  }

  const first = samples[0];
  const preferExternal = first && !first.embeddable;

  if (preferExternal && first) {
    return (
      <a href={first.externalUrl} target="_blank" rel="noreferrer" className={className}>
        {label} <ExternalLink size={14} />
      </a>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        <Play size={14} strokeWidth={2.25} />
        {label}
      </button>
      <SampleViewerModal
        samples={samples}
        open={open}
        onClose={() => setOpen(false)}
        initialIndex={launchIndex}
      />
    </>
  );
}

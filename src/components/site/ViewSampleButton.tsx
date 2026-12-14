'use client';

import { ExternalLink, Play } from 'lucide-react';
import type { Project } from '@/lib/cms/types';
import { SampleViewerModal } from './SampleViewerModal';
import { useProjectSamples } from './useProjectSamples';

const LINK_CLASS =
  'inline-flex items-center gap-2 text-sm font-semibold text-forest underline decoration-mint/60 underline-offset-4 transition hover:text-pine-700';
const PRIMARY_CLASS =
  'inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-pine-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint';

/** Opens the interactive sample (lightbox or external). */
export function ViewSampleButton({
  project,
  hasLocalScorm,
  variant = 'link',
}: {
  project: Project;
  hasLocalScorm: boolean;
  variant?: 'link' | 'primary';
}) {
  const {
    samples,
    launchIndex,
    first,
    hasSamples,
    preferExternal,
    viewerOpen,
    setViewerOpen,
  } = useProjectSamples(project, hasLocalScorm);
  const primary = variant === 'primary';
  const className = primary ? PRIMARY_CLASS : LINK_CLASS;
  const label = primary ? 'Try it' : 'View sample';

  if (!hasSamples) {
    if (primary) return null;
    return (
      <p className="text-sm text-ink-muted">
        {project.sampleNote?.trim() || 'Sample available on request.'}
      </p>
    );
  }

  if (preferExternal && first) {
    return (
      <a href={first.externalUrl} target="_blank" rel="noreferrer" className={className}>
        {label} <ExternalLink size={14} />
      </a>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setViewerOpen(true)} className={className}>
        <Play size={14} strokeWidth={2.25} />
        {label}
      </button>
      <SampleViewerModal
        samples={samples}
        open={viewerOpen}
        onClose={() => setViewerOpen(false)}
        initialIndex={launchIndex}
      />
    </>
  );
}

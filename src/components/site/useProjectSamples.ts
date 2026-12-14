'use client';

import { useMemo, useState } from 'react';
import type { Project } from '@/lib/cms/types';
import { buildProjectSamples, getFirstEmbeddableSampleIndex } from '@/lib/playback';

/** Shared sample list + open behavior for portfolio cards and case-study CTAs. */
export function useProjectSamples(project: Project, hasLocalScorm: boolean) {
  const [viewerOpen, setViewerOpen] = useState(false);
  const samples = useMemo(
    () => buildProjectSamples(project, hasLocalScorm),
    [project, hasLocalScorm],
  );
  const launchIndex = useMemo(() => getFirstEmbeddableSampleIndex(samples), [samples]);
  const first = samples[0];
  const preferExternal = Boolean(first && !first.embeddable);

  function openSample() {
    if (!first) return;
    if (preferExternal) {
      window.open(first.externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setViewerOpen(true);
  }

  return {
    samples,
    launchIndex,
    first,
    hasSamples: samples.length > 0,
    preferExternal,
    viewerOpen,
    setViewerOpen,
    openSample,
  };
}

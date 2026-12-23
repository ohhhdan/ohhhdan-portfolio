'use client';

import Link from 'next/link';
import { ExternalLink, Play } from 'lucide-react';
import type { Project } from '@/lib/cms/types';
import { SampleViewerModal } from './SampleViewerModal';
import { ToolChips } from './ToolChips';
import { useProjectSamples } from './useProjectSamples';

function CardVisual({ project }: { project: Project }) {
  const src = project.screenshots?.find((s) => s.trim());
  if (!src) {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-md bg-forest px-6 text-center shadow-[0_1px_2px_rgba(27,74,56,0.12)] ring-1 ring-forest/15">
        <div className="pointer-events-none absolute inset-0 opacity-80 hero-cover-mesh" aria-hidden />
        <p className="relative font-heading text-lg font-bold uppercase leading-tight tracking-[0.08em] text-white/90">
          {project.client}
        </p>
      </div>
    );
  }
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-md bg-white shadow-[0_1px_3px_rgba(27,74,56,0.12)] ring-1 ring-forest/10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="h-full w-full object-contain object-center" />
    </div>
  );
}

export function PortfolioCard({
  project,
  hasLocalScorm,
}: {
  project: Project;
  hasLocalScorm: boolean;
}) {
  const {
    samples,
    launchIndex,
    hasSamples,
    preferExternal,
    viewerOpen,
    setViewerOpen,
    openSample,
  } = useProjectSamples(project, hasLocalScorm);
  const href = `/work/${project.slug}`;

  return (
    <>
      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface transition hover:border-outline">
        <Link href={href} className="block overflow-hidden border-b border-forest/10 bg-pine-50 p-3 sm:p-3.5">
          <div className="aspect-video w-full">
            <CardVisual project={project} />
          </div>
        </Link>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-teal">
                {project.client}
              </p>
              {project.engagementLabel?.trim() ? (
                <span className="rounded-full border border-forest/15 bg-paper px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-forest">
                  {project.engagementLabel}
                </span>
              ) : null}
            </div>
            <Link href={href}>
              <h3 className="mt-1.5 font-heading text-lg font-bold tracking-wide text-forest transition group-hover:text-pine-700">
                {project.title}
              </h3>
            </Link>
            {project.period ? (
              <p className="mt-1 text-xs font-medium text-ink-muted">{project.period}</p>
            ) : null}
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.summary}</p>
          </div>

          <div className="mt-auto flex flex-col gap-3 pt-1">
            <ToolChips tools={(project.technologies ?? []).filter((t) => !t.startsWith('['))} />
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={href}
                className="inline-flex items-center justify-center rounded-full bg-forest px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-pine-700"
              >
                Case study
              </Link>
              {hasSamples ? (
                <button
                  type="button"
                  onClick={openSample}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-outline bg-surface px-4 py-2.5 text-sm font-semibold text-forest transition hover:border-forest/40 hover:bg-white"
                >
                  {preferExternal ? (
                    <ExternalLink size={14} aria-hidden />
                  ) : (
                    <Play size={14} strokeWidth={2.25} aria-hidden />
                  )}
                  Try it
                </button>
              ) : project.sampleNote?.trim() ? (
                <span className="text-sm text-ink-muted">{project.sampleNote}</span>
              ) : null}
            </div>
          </div>
        </div>
      </article>

      {!preferExternal ? (
        <SampleViewerModal
          samples={samples}
          open={viewerOpen}
          onClose={() => setViewerOpen(false)}
          initialIndex={launchIndex}
        />
      ) : null}
    </>
  );
}

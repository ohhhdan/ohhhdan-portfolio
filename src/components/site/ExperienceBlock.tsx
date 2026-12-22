import { Briefcase } from 'lucide-react';
import type { EarlierRole, ExperienceItem } from '@/lib/cms/types';
import { Section } from './Section';

function RoleHighlights({ highlights }: { highlights: string[] }) {
  if (!highlights.length) return null;
  return (
    <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-ink-muted marker:text-mint">
      {highlights.map((h, j) => (
        <li key={j}>{h}</li>
      ))}
    </ul>
  );
}

function ExperienceRoles({ roles }: { roles: NonNullable<ExperienceItem['roles']> }) {
  return (
    <div className="mt-7 space-y-5">
      {roles.map((role) => (
        <div
          key={role.title + role.period}
          className="rounded-xl border border-forest/10 bg-paper/90 px-4 py-5 sm:px-5"
        >
          <h4 className="font-heading text-base font-bold uppercase tracking-wide text-forest">{role.title}</h4>
          <p className="mt-1 text-sm font-semibold text-teal">{role.period}</p>
          {role.description ? (
            <p className="mt-3 text-[15px] leading-relaxed text-ink">{role.description}</p>
          ) : null}
          <RoleHighlights highlights={role.highlights} />
          {role.presentationUrl ? (
            <p className="mt-4">
              <a
                href={role.presentationUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-forest underline decoration-mustard decoration-2 underline-offset-4 transition hover:text-tertiary"
              >
                {role.presentationLabel ?? 'Watch presentation'}
              </a>
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function EarlierList({ lines }: { lines: EarlierRole[] }) {
  return (
    <ul className="divide-y divide-forest/10 overflow-hidden rounded-xl border border-forest/10 bg-surface">
      {lines.map((line) => (
        <li key={line.title + line.company} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3 sm:px-5">
          <p className="text-sm text-ink">
            <span className="font-semibold">{line.title}</span>
            <span className="text-ink-muted"> · {line.company}</span>
          </p>
          {line.period ? <p className="text-sm font-semibold text-teal">{line.period}</p> : null}
        </li>
      ))}
    </ul>
  );
}

export function ExperienceBlock({ items }: { items: ExperienceItem[] }) {
  return (
    <Section id="experience" eyebrow="Experience" title="Work history" className="!pt-6 sm:!pt-8">
      <div className="space-y-6">
        {items.map((job) => {
          if (job.lines?.length) {
            return (
              <div key={job.id}>
                <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-forest">Earlier</h3>
                <div className="mt-3">
                  <EarlierList lines={job.lines} />
                </div>
              </div>
            );
          }

          const hasRoles = Boolean(job.roles?.length);

          return (
            <article
              key={job.id}
              className="rounded-xl border border-outline-variant bg-surface px-5 py-6 transition duration-300 hover:border-mint motion-reduce:transition-none sm:px-7"
            >
              <div className="flex flex-wrap items-baseline gap-2">
                <Briefcase className="hidden text-mustard sm:inline" size={18} strokeWidth={2} aria-hidden />
                {hasRoles ? (
                  <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-forest">{job.company}</h3>
                ) : (
                  <>
                    <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-forest">{job.title}</h3>
                    <span className="text-ink-muted">·</span>
                    <span className="font-semibold text-pine-700">{job.company}</span>
                  </>
                )}
              </div>
              <p className="mt-1 text-sm font-semibold text-teal">{job.period}</p>
              {!hasRoles && job.roleProgression ? (
                <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">{job.roleProgression}</p>
              ) : null}
              {job.description ? (
                <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink sm:text-base">{job.description}</p>
              ) : null}

              {hasRoles ? (
                <ExperienceRoles roles={job.roles!} />
              ) : (
                <div className={job.description ? 'mt-2' : 'mt-4'}>
                  <RoleHighlights highlights={job.highlights ?? []} />
                </div>
              )}

              {job.presentationUrl ? (
                <p className="mt-5">
                  <a
                    href={job.presentationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-semibold text-forest underline decoration-mustard decoration-2 underline-offset-4 transition hover:text-tertiary"
                  >
                    {job.presentationLabel ?? 'Watch presentation'}
                  </a>
                </p>
              ) : null}
            </article>
          );
        })}
      </div>
    </Section>
  );
}

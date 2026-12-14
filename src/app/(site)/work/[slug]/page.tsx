import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getCollection } from '@/lib/cms/db';
import type { Project, ProjectDecision } from '@/lib/cms/types';
import { scormPackageExists } from '@/lib/scorm/package-root';
import { ScreenshotCarousel } from '@/components/site/ScreenshotCarousel';
import { ViewSampleButton } from '@/components/site/ViewSampleButton';
import { SITE_NAME, SITE_URL } from '@/lib/site';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getCollection<Project>('projects').map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getCollection<Project>('projects').find((p) => p.slug === slug);
  if (!project) return { title: 'Work' };

  const description =
    project.summary ||
    [project.problem, project.context].filter(Boolean).join(' ') ||
    `${project.title}, a case study by ${SITE_NAME}`;

  return {
    title: project.title,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} | ${SITE_NAME}`,
      description,
      url: `/work/${project.slug}`,
      type: 'article',
    },
  };
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-heading text-2xl font-bold uppercase tracking-[0.04em] text-forest sm:text-3xl">
      {children}
    </h2>
  );
}

function StripItem({ label, value }: { label: string; value?: string }) {
  if (!value?.trim()) return null;
  return (
    <div className="border-l-2 border-mint pl-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest/70">{label}</p>
      <p className="mt-1 text-sm font-medium leading-snug text-ink sm:text-base">{value}</p>
    </div>
  );
}

function Decision({ decision, index }: { decision: ProjectDecision; index: number }) {
  return (
    <li className="mx-auto max-w-3xl">
      <p className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-teal">
        {String(index + 1).padStart(2, '0')}
      </p>
      {decision.title.trim() ? (
        <h3 className="mt-1 text-lg font-semibold text-forest">{decision.title}</h3>
      ) : null}
      {decision.body.trim() ? <p className="mt-2 leading-relaxed text-ink">{decision.body}</p> : null}
    </li>
  );
}

export default async function WorkProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getCollection<Project>('projects').find((p) => p.slug === slug);
  if (!project) notFound();

  const hasLocalScorm = Boolean(project.scormPackageId && scormPackageExists(project.scormPackageId));
  const pageUrl = `${SITE_URL}/work/${project.slug}`;
  // Preview carousel uses screenshots in the order defined in data/projects.json.
  const previewImages = (project.screenshots ?? []).map((s) => s.trim()).filter(Boolean);
  const tools = (project.technologies ?? []).filter((t) => t.trim());
  const approach = (project.approach ?? []).filter((a) => a.trim());
  const results = (project.results ?? []).filter((r) => r.trim());
  const authored = (project.decisions ?? []).filter((d) => d.title?.trim() || d.body?.trim());
  const decisions: ProjectDecision[] = authored.map((d) => ({
    ...d,
    title: d.title ?? '',
    body: d.body ?? '',
  }));
  const titledDecisions = decisions.filter((d) => d.title.trim());
  // Prefer titled decisions as "Key decisions". Approach bullets (and untitled decision bodies)
  // never get that label — they render under "Approach".
  const approachItems =
    titledDecisions.length === 0
      ? decisions.length
        ? decisions
        : approach.map((a) => ({ title: '', body: a }))
      : [];
  const processItems = titledDecisions.length ? titledDecisions : approachItems;
  const processHeading = titledDecisions.length
    ? 'Key decisions'
    : approachItems.length
      ? 'Approach'
      : '';
  const showApproachSection = titledDecisions.length > 0 && approach.length > 0;
  const video = project.walkthroughVideo?.trim();
  const impact = project.impact?.trim() || results[0];
  const challenge = [project.context, project.problem].filter((s) => s?.trim());
  const goal = project.goal?.trim();

  const creativeWorkLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.summary,
    url: pageUrl,
    creator: {
      '@type': 'Person',
      name: SITE_NAME,
      url: SITE_URL,
    },
    about: project.client,
    keywords: tools.join(', '),
  };

  return (
    <article className="bg-paper pb-16 sm:pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkLd) }}
      />

      <header className="hero-mesh border-b border-forest/10 px-4 pb-10 pt-8 sm:px-6 sm:pb-14">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/work"
            className="inline-flex items-center gap-1 text-sm font-medium text-forest/80 transition hover:text-forest"
          >
            <ArrowLeft size={16} /> Work
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal">{project.client}</p>
            {project.engagementLabel?.trim() ? (
              <span className="rounded-full border border-forest/15 bg-surface px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-forest">
                {project.engagementLabel}
              </span>
            ) : null}
          </div>
          <h1 className="mt-2 font-heading text-4xl font-bold uppercase tracking-[0.03em] text-forest sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted sm:text-xl">{project.summary}</p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <StripItem label="Impact" value={impact} />
            <StripItem label="Built with" value={tools.join(', ')} />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ViewSampleButton project={project} hasLocalScorm={hasLocalScorm} variant="primary" />
          </div>
        </div>
      </header>

      <div className="px-4 sm:px-6">
        {video ? (
          <div className="mx-auto max-w-3xl pt-10 sm:pt-12">
            <figure>
              <div className="aspect-video overflow-hidden rounded-xl border border-forest/10 bg-ink shadow-sm">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={previewImages[0]}
                  className="h-full w-full object-contain"
                >
                  <source src={video} />
                  {project.walkthroughCaptions?.trim() ? (
                    <track kind="captions" src={project.walkthroughCaptions} srcLang="en" label="English" default />
                  ) : null}
                </video>
              </div>
              <figcaption className="mt-2 text-sm text-ink-muted">Walkthrough</figcaption>
            </figure>
          </div>
        ) : null}

        <div className="mx-auto max-w-3xl">
          {goal || project.briefQuote?.trim() || challenge.length ? (
            <section className="mt-14">
              <SectionHeading>The brief</SectionHeading>
              {goal ? <p className="mt-5 leading-relaxed text-ink">{goal}</p> : null}
              {project.briefQuote?.trim() ? (
                <blockquote className="mt-5 border-l-4 border-mustard pl-5">
                  <p className="font-heading text-2xl leading-snug text-forest sm:text-3xl">
                    &ldquo;{project.briefQuote}&rdquo;
                  </p>
                  {project.briefAttribution?.trim() ? (
                    <footer className="mt-2 text-sm text-ink-muted">{project.briefAttribution}</footer>
                  ) : null}
                </blockquote>
              ) : null}
              {challenge.map((p) => (
                <p key={p!.slice(0, 40)} className="mt-4 leading-relaxed text-ink">
                  {p}
                </p>
              ))}
            </section>
          ) : null}

          {showApproachSection ? (
            <section className="mt-14">
              <SectionHeading>Approach</SectionHeading>
              <ul className="mt-5 space-y-3">
                {approach.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed text-ink">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        {processItems.length && processHeading ? (
          <section className="mx-auto mt-14 max-w-3xl">
            <SectionHeading>{processHeading}</SectionHeading>
            <ol className="mt-6 space-y-10">
              {processItems.map((d, i) => (
                <Decision key={`${i}-${d.title || d.body.slice(0, 40)}`} decision={d} index={i} />
              ))}
            </ol>
          </section>
        ) : null}

        {!video && previewImages.length ? (
          <section className="mx-auto mt-14 max-w-3xl">
            <SectionHeading>Preview</SectionHeading>
            <div className="mt-6">
              <ScreenshotCarousel images={previewImages} title={project.title} />
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}

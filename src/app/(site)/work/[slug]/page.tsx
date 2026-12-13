import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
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

function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-xl border border-forest/10 bg-surface shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="w-full object-cover object-top" />
      </div>
      {caption?.trim() ? <figcaption className="mt-2 text-sm text-ink-muted">{caption}</figcaption> : null}
    </figure>
  );
}

function Decision({ decision, index }: { decision: ProjectDecision; index: number }) {
  const hasImage = Boolean(decision.image?.trim());
  return (
    <li className={hasImage ? 'grid gap-6 sm:grid-cols-2 sm:items-center' : 'mx-auto max-w-3xl'}>
      <div className={hasImage && index % 2 === 1 ? 'sm:order-2' : ''}>
        <p className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-teal">
          {String(index + 1).padStart(2, '0')}
        </p>
        {decision.title.trim() ? (
          <h3 className="mt-1 text-lg font-semibold text-forest">{decision.title}</h3>
        ) : null}
        {decision.body.trim() ? <p className="mt-2 leading-relaxed text-ink">{decision.body}</p> : null}
      </div>
      {hasImage ? (
        <Figure src={decision.image!} alt={decision.title} caption={decision.caption} />
      ) : null}
    </li>
  );
}

function nextProject(projects: Project[], current: Project): Project | undefined {
  const peers = projects
    .filter((p) => Boolean(p.featured) === Boolean(current.featured))
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  if (peers.length < 2) return undefined;
  const i = peers.findIndex((p) => p.slug === current.slug);
  return peers[(i + 1) % peers.length];
}

export default async function WorkProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const projects = getCollection<Project>('projects');
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const hasLocalScorm = Boolean(project.scormPackageId && scormPackageExists(project.scormPackageId));
  const pageUrl = `${SITE_URL}/work/${project.slug}`;
  const screenshots = (project.screenshots ?? []).filter((s) => s.trim());
  const tools = (project.technologies ?? []).filter((t) => t.trim());
  const approach = (project.approach ?? []).filter((a) => a.trim());
  const results = (project.results ?? []).filter((r) => r.trim());
  const authored = (project.decisions ?? []).filter((d) => d.title?.trim() || d.body?.trim());
  const decisions: ProjectDecision[] = authored.length
    ? authored.map((d) => ({ ...d, title: d.title ?? '', body: d.body ?? '' }))
    : approach.map((a) => ({ title: '', body: a }));
  const video = project.walkthroughVideo?.trim();
  const heroImage = video ? undefined : screenshots[0];
  const galleryImages = video ? screenshots : screenshots.slice(1);
  const impact = project.impact?.trim() || results[0];
  const challenge = [project.context, project.problem].filter((s) => s?.trim());
  const next = nextProject(projects, project);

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
        <div className="mx-auto max-w-5xl">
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
          <h1 className="mt-2 max-w-3xl font-heading text-4xl font-bold uppercase tracking-[0.03em] text-forest sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-muted sm:text-xl">
            {project.goal?.trim() || project.summary}
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            <StripItem label="Role" value={project.roleLine} />
            <StripItem label="Timeline" value={project.period} />
            <StripItem label="Impact" value={impact} />
          </div>

          <div className="mt-8">
            <ViewSampleButton project={project} hasLocalScorm={hasLocalScorm} variant="primary" />
          </div>
        </div>
      </header>

      <div className="px-4 sm:px-6">
        <div className="mx-auto max-w-5xl pt-10 sm:pt-12">
          {video ? (
            <figure>
              <video
                controls
                playsInline
                preload="metadata"
                poster={screenshots[0]}
                className="w-full rounded-xl border border-forest/10 bg-ink shadow-md"
              >
                <source src={video} />
                {project.walkthroughCaptions?.trim() ? (
                  <track kind="captions" src={project.walkthroughCaptions} srcLang="en" label="English" default />
                ) : null}
              </video>
              <figcaption className="mt-2 text-sm text-ink-muted">Walkthrough</figcaption>
            </figure>
          ) : heroImage ? (
            <Figure src={heroImage} alt={`${project.title}, main screen`} />
          ) : (
            <div className="flex aspect-[16/9] items-center justify-center rounded-xl border border-dashed border-forest/20 bg-surface px-6 text-center">
              <p className="text-sm font-medium text-ink-muted">{project.builtNote?.trim() || '[HERO MEDIA]'}</p>
            </div>
          )}
        </div>

        <div className="mx-auto max-w-3xl">
          {project.briefQuote?.trim() || challenge.length ? (
            <section className="mt-14">
              <SectionHeading>The brief</SectionHeading>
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
        </div>

        {decisions.length ? (
          <section className="mx-auto mt-14 max-w-5xl">
            <div className="mx-auto max-w-3xl">
              <SectionHeading>Key decisions</SectionHeading>
            </div>
            <ol
              className={`mt-6 space-y-12 ${decisions.some((d) => d.image?.trim()) ? '' : 'mx-auto max-w-3xl'}`}
            >
              {decisions.map((d, i) => (
                <Decision key={`${i}-${d.title || d.body.slice(0, 40)}`} decision={d} index={i} />
              ))}
            </ol>
          </section>
        ) : null}

        {galleryImages.length ? (
          <section className="mx-auto mt-14 max-w-5xl">
            <div className="mx-auto max-w-3xl">
              <SectionHeading>More screens</SectionHeading>
            </div>
            <div className="mt-6">
              <ScreenshotCarousel images={galleryImages} title={project.title} />
            </div>
          </section>
        ) : null}

        <div className="mx-auto max-w-3xl">
          {results.length ? (
            <section className="mt-14 rounded-2xl bg-forest px-6 py-8 text-white sm:px-8">
              <h2 className="font-heading text-2xl font-bold uppercase tracking-[0.04em] sm:text-3xl">Results</h2>
              <ul className="mt-5 space-y-3">
                {results.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed text-white/90">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {tools.length ? (
            <p className="mt-8 text-sm text-ink-muted">
              <span className="font-semibold text-forest">Built with</span> {tools.join(', ')}
            </p>
          ) : null}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-8">
            <ViewSampleButton project={project} hasLocalScorm={hasLocalScorm} variant="primary" />
            {next ? (
              <Link
                href={`/work/${next.slug}`}
                className="group ml-auto inline-flex items-center gap-2 text-sm font-semibold text-forest transition hover:text-pine-700"
              >
                <span className="text-ink-muted">Next:</span> {next.title}
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

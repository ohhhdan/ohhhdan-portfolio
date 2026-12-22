import Link from 'next/link';
import { ArrowLeft, Download } from 'lucide-react';
import type { Profile } from '@/lib/cms/types';

export function BackgroundIntro({ profile }: { profile: Profile }) {
  const paragraphs =
    profile.bioParagraphs?.filter((p) => p.trim()).length
      ? profile.bioParagraphs.filter((p) => p.trim())
      : profile.summary?.trim()
        ? [profile.summary.trim()]
        : [];

  return (
    <>
      <div className="no-print border-b border-forest/10 bg-paper px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm font-semibold text-forest transition hover:text-tertiary"
          >
            <ArrowLeft size={16} aria-hidden />
            Back to home
          </Link>
          <a
            href="/background/resume"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-outline bg-surface px-4 py-2.5 text-sm font-semibold text-forest transition hover:border-forest/35 hover:bg-white"
          >
            <Download size={15} aria-hidden />
            Download PDF
          </a>
        </div>
      </div>

      <div className="print-resume-header border-b border-forest/10 bg-surface px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-5xl">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-teal">Bio &amp; resume</p>
          <h1 className="font-heading mt-2 text-3xl font-bold uppercase tracking-wide text-forest sm:text-4xl">
            {profile.name}
          </h1>
          {profile.headline ? <p className="mt-1 text-ink-muted">{profile.headline}</p> : null}
          {paragraphs.length ? (
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-ink sm:text-lg">
              {paragraphs.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
          ) : null}
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-forest underline decoration-mint underline-offset-2"
              >
                {profile.email}
              </a>
            </li>
            {profile.location ? <li>{profile.location}</li> : null}
            <li className="no-print">
              <Link href="/work" className="font-medium text-forest underline decoration-mint underline-offset-2">
                See the work
              </Link>
            </li>
            <li className="no-print">
              <Link href="/#contact" className="font-medium text-forest underline decoration-mint underline-offset-2">
                Get in touch
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

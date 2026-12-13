import Link from 'next/link';
import { Hero } from '@/components/site/Hero';
import { ContactForm } from '@/components/site/ContactForm';
import { PortfolioGrid } from '@/components/site/PortfolioGrid';
import { getCollection, getSingleton } from '@/lib/cms/db';
import type { Profile, Project } from '@/lib/cms/types';

export default function HomePage() {
  const profile = getSingleton<Profile>('profile');
  if (!profile) {
    return (
      <div className="px-4 py-24 text-center">
        <p className="text-ink-muted">This page is still being set up. Please check back soon.</p>
      </div>
    );
  }

  const featured = getCollection<Project>('projects')
    .filter((project) => project.featured)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

  return (
    <>
      <Hero profile={profile} />
      {featured.length ? (
        <section id="work" className="scroll-mt-24 bg-paper px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-heading text-2xl font-bold uppercase tracking-[0.04em] text-forest sm:text-3xl">
              Selected work
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Courses and simulations for people who have to do the work in the product.
            </p>
          </div>
          <div className="mt-8">
            <PortfolioGrid projects={featured} />
          </div>
          <div className="mx-auto mt-8 max-w-5xl">
            <Link
              href="/work"
              className="text-sm font-semibold text-forest underline decoration-mint decoration-2 underline-offset-4 transition hover:text-mustard"
            >
              All projects
            </Link>
          </div>
        </section>
      ) : null}
      <ContactForm
        email={profile.email}
        formEnabled={Boolean(process.env.SMTP_HOST && process.env.CONTACT_TO_EMAIL)}
      />
    </>
  );
}

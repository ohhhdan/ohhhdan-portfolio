import type { Metadata } from 'next';
import { BackgroundIntro } from '@/components/site/BackgroundIntro';
import { getSingleton } from '@/lib/cms/db';
import type { Profile } from '@/lib/cms/types';

export const metadata: Metadata = {
  title: 'Bio',
  description:
    'Dan Winter is a learning experience design leader with fifteen years in customer education, known for scenario-based learning, in-course simulation, and scalable design standards.',
  alternates: { canonical: '/background' },
  openGraph: {
    title: 'Bio | Dan Winter',
    description:
      'Dan Winter is a learning experience design leader with fifteen years in customer education, known for scenario-based learning, in-course simulation, and scalable design standards.',
    url: '/background',
  },
};

export default function BackgroundPage() {
  const profile = getSingleton<Profile>('profile');
  if (!profile) {
    return (
      <div className="px-4 py-24 text-center">
        <p className="text-ink-muted">This page is still being set up. Please check back soon.</p>
      </div>
    );
  }

  return (
    <div className="bg-paper pb-16 sm:pb-20">
      <BackgroundIntro profile={profile} />
    </div>
  );
}

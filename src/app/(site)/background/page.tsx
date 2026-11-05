import type { Metadata } from 'next';
import { BackgroundIntro } from '@/components/site/BackgroundIntro';
import { getSingleton } from '@/lib/cms/db';
import type { Profile } from '@/lib/cms/types';

export const metadata: Metadata = {
  title: 'Bio',
  description:
    'Dan Winter designs courses and simulations for customer and partner teams who have to do complicated work in a product.',
  alternates: { canonical: '/background' },
  openGraph: {
    title: 'Bio | Dan Winter',
    description:
      'Dan Winter designs courses and simulations for customer and partner teams who have to do complicated work in a product.',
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

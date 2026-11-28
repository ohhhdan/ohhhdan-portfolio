import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Under construction',
  description: 'This site is under construction.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Under construction',
    description: 'This site is under construction.',
  },
  twitter: {
    title: 'Under construction',
    description: 'This site is under construction.',
  },
};

export default function UnderConstructionPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-paper px-6 text-center">
      <h1 className="font-heading text-4xl font-bold uppercase tracking-[0.06em] text-forest sm:text-5xl">
        Under construction
      </h1>
      <a
        href="https://www.linkedin.com/in/ohhhdan"
        className="mt-8 text-base font-semibold text-forest underline decoration-mint decoration-2 underline-offset-4 transition hover:text-mustard"
      >
        www.linkedin.com/in/ohhhdan
      </a>
    </main>
  );
}

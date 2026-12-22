export function SiteBanner() {
  return (
    <div className="no-print on-forest border-b border-forest/15 bg-forest px-4 py-2.5 text-center sm:px-6">
      <p className="mx-auto max-w-3xl text-sm leading-snug text-white/95">
        Welcome to my site! Excuse the dust - still making updates. Hit me up at{' '}
        <a
          href="mailto:daniel.c.winter@live.com"
          className="font-semibold text-mint-soft underline decoration-mint/50 underline-offset-2 transition hover:text-white hover:decoration-white"
        >
          daniel.c.winter@live.com
        </a>{' '}
        to chat!
      </p>
    </div>
  );
}

/**
 * The Dan Winter bow tie, taken from the logo artwork: detail + slight tilt = creative precision.
 */
export function BowTieLogo({
  className = '',
  size = 'md',
  tone = 'onLight',
}: {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  /** `onDark` for forest/cover surfaces (softer box, same white mark). */
  tone?: 'onLight' | 'onDark';
}) {
  const box = size === 'lg' ? 'h-24 w-24' : size === 'sm' ? 'h-10 w-10' : 'h-16 w-16';
  const shell =
    tone === 'onDark'
      ? 'bg-pine-700/80 shadow-none ring-1 ring-white/25'
      : 'bg-forest shadow-md ring-1 ring-ink/10 hover:shadow-lg motion-reduce:hover:shadow-md';

  return (
    <div
      className={`inline-flex shrink-0 -rotate-3 items-center justify-center rounded-lg transition-transform duration-300 ease-out hover:-rotate-6 motion-reduce:hover:-rotate-3 ${shell} ${box} ${className}`}
      aria-hidden
    >
      <svg viewBox="326.5 276.9 172.7 128.9" className="w-[76%]" fill="white" aria-hidden>
        <path d="M471.2,281l-4.1,1L428,315c-0.1,0-0.1-0.1-0.2-0.1c-0.8-0.3-1.5-0.8-2.4-1c-1.1-0.3-2.2-0.5-3.1-0.7 c-1-0.1-2.1-0.2-3.3-0.1c-1.8,0.1-4.5,0.6-8.1,1.4c-1.3,0.3-2.8,0.6-4.4,1c-1.8,0.4-3.4,0.8-4.8,1.2c-3,0.8-5.3,1.5-6.7,2 c-2.2,0.9-4.1,2.2-5.9,3.9c-0.7,0.7-1.4,1.4-2,2.1c0,0-0.1,0.1-0.1,0.1l-49.7-11.1l-4.1,1c-1.9,0.5-3.1,2.4-2.6,4.3l19.6,80.1 c0.5,1.9,2.4,3.1,4.3,2.6l4.1-1l33.2-28.4l6.5-1.6l41-10l6.5-1.6l42.6,9.9l4.1-1c1.9-0.5,3.1-2.4,2.6-4.3l-19.6-80.1 C475,281.7,473.1,280.6,471.2,281z M383.2,333.1c-0.2,1.6-0.2,3.3,0,5.1c0.1,0.6,0.2,1.2,0.3,1.8l0.2,0.6l-16.4,8.9l1.3,5.5 l18.6,0.3l0.4,1.7l1.1,4.3l0.7,2.8L356.4,392l-17.2-70.3l44.2,10.2C383.4,332.3,383.3,332.7,383.2,333.1z M436.4,353.4l-0.8,0.2 l-37.4,9.1l-0.8,0.2l-0.1-0.5l-5.7-23.4c-1-3.8-0.2-7.1,2.4-10c1-1.3,2.5-2.4,4.5-3.2c2-0.7,5.4-1.6,10.1-2.8 c4.9-1.2,8.2-1.9,10.1-2.1c1.9-0.2,3.5,0,4.9,0.5c3.6,1.1,6,3.8,7,8.1L436.4,353.4z M486.2,360.3l-42.2-9.5l-0.7-2.9l-1-4.1 l-0.5-1.9l16.4-8.9l-1.3-5.5l-18.6-0.4l0-0.1c-0.2-0.8-0.5-1.6-0.7-2.4c-0.6-1.6-1.4-3-2.3-4.3c-0.3-0.4-0.6-0.7-0.8-1l34.7-29.5 L486.2,360.3z" />
      </svg>
    </div>
  );
}

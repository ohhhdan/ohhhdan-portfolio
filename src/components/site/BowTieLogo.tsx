/**
 * Bow tie mark from brand guidelines: detail + slight tilt = creative precision.
 */
export function BowTieLogo({
  className = '',
  size = 'md',
  tone = 'onLight',
}: {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  /** `onDark` for forest/cover surfaces (softer box, still mint detail). */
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
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[58%] w-[58%]"
        aria-hidden
      >
        <title>Bow tie</title>
        {/* Left wing */}
        <path
          d="M6 12 L19 19.5 V28.5 L6 36 Z"
          fill="white"
          stroke="#69bc92"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Knot */}
        <path
          d="M19 19.5 H29 V28.5 H19 Z"
          fill="white"
          stroke="#69bc92"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Right wing */}
        <path
          d="M42 12 L29 19.5 V28.5 L42 36 Z"
          fill="white"
          stroke="#69bc92"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/**
 * One word in two scripts. English letters K A D I hang from the Hindi top line,
 * the I carries the curl of ी, and the D carries the dot of ड़.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 316 184" role="img" aria-label="Kadi, कड़ी" fill="none" stroke="currentColor">
      <g strokeWidth="22" strokeLinejoin="round">
        <path d="M0 58H316" />
        <path d="M34 58V154M88 62C82 88 62 100 36 104C66 104 84 122 89 154" />
        <path d="M112 154L142 62L172 154M124 122H160" />
        <path d="M202 58V145H208C262 145 262 60 208 58" />
        <path d="M286 154V52C286 0 226 0 216 50" />
      </g>
      <circle cx="226" cy="172" r="12" fill="currentColor" stroke="none" />
    </svg>
  );
}

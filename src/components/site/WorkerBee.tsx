/** The Manchester worker bee, drawn small. Decoration only. */
export function WorkerBee({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <ellipse cx="24" cy="30" rx="8" ry="12" />
      <path d="M16.6 26h14.8M16.2 31h15.6M17.6 36h12.8" />
      <circle cx="24" cy="14" r="4.5" fill="currentColor" />
      <path d="M21.5 10.5 18 5M26.5 10.5 30 5" />
      <path d="M17 22C9 14 3 16 3 21s8 7 13.5 5.5M31 22c8-8 14-6 14-1s-8 7-13.5 5.5" />
      <path d="M24 42v3" />
    </svg>
  );
}

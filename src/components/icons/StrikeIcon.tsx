export function StrikeIcon({ className }: { className?: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 12h18v2H3v-2zm4-5h10v2h-3a2 2 0 0 0 0 4h-2v-2a4 4 0 0 1-4-4h-1V7zm3 9h4v2h-4v-2z"
        fill="currentColor"
      />
    </svg>
  );
}

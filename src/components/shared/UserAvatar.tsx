"use client";

export function UserAvatar() {
  return (
    <button
      type="button"
      aria-label="User profile"
      className="w-10 h-10 rounded-full overflow-hidden cursor-pointer bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[var(--color-accent-gold)] focus-visible:outline-offset-2"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
      </svg>
    </button>
  );
}

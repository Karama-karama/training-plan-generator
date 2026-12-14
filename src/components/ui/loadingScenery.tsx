export default function Tree({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 36 56"
      className={`h-14 w-9 text-zinc-700 ${className}`}
      fill="none"
    >
      {/* trunk */}
      <rect x="16" y="34" width="4" height="18" rx="1.5" fill="currentColor" opacity="0.65" />
      {/* foliage */}
      <circle cx="18" cy="24" r="11" fill="currentColor" opacity="0.55" />
      <circle cx="11" cy="28" r="8" fill="currentColor" opacity="0.45" />
      <circle cx="25" cy="28" r="8" fill="currentColor" opacity="0.45" />
    </svg>
  )
}

export  function Streetlight({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 44 68"
      className={`h-16 w-11 text-zinc-600 ${className}`}
      fill="none"
    >
      {/* pole */}
      <rect x="12" y="14" width="3" height="50" rx="1" fill="currentColor" opacity="0.65" />
      {/* arm */}
      <path
        d="M13.5 14H31C33.2 14 35 15.8 35 18V20"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* lamp head & soft glow */}
      <rect x="30" y="20" width="10" height="4" rx="1.5" fill="#FDE68A" opacity="0.85" />
      <circle cx="35" cy="24" r="5" fill="#FDE047" opacity="0.18" />
    </svg>
  )
}
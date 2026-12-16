export function PolycnLogo({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Default: rounded square */}
      <rect x="3" y="3" width="11.5" height="11.5" rx="3.5" fill="currentColor" />
      {/* Frosted / Crystal: circle */}
      <circle
        cx="23.25"
        cy="8.75"
        r="5.75"
        fill="currentColor"
        fillOpacity="0.55"
      />
      {/* Brutal: sharp square */}
      <rect
        x="3"
        y="17.5"
        width="11.5"
        height="11.5"
        rx="0.75"
        fill="currentColor"
        fillOpacity="0.82"
      />
      {/* Vanguard: chamfered polygon */}
      <polygon
        points="17.5,17.5 25.5,17.5 29,21 29,29 21,29 17.5,25.5"
        fill="currentColor"
      />
    </svg>
  )
}

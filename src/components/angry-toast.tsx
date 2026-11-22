export function AngryToast({
  className = "",
  color = "var(--pop)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M6 21 V10 C6 6 8.5 4 12 4 C15.5 4 18 6 18 10 V21 Z"
        fill={color}
        stroke="#0a0a0a"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M8.2 10.2 L10.8 11.2 M15.8 10.2 L13.2 11.2"
        stroke="#0a0a0a"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="9.7" cy="12.6" r="0.8" fill="#0a0a0a" />
      <circle cx="14.3" cy="12.6" r="0.8" fill="#0a0a0a" />
      <path
        d="M10 16 Q12 14.2 14 16"
        stroke="#0a0a0a"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

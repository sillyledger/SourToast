export type ToastVariant =
  | "mould"
  | "burnt"
  | "crumbs"
  | "bitten"
  | "cracked"
  | "stale"
  | "halved"
  | "cooked"
  | "undecided"
  | "misfit"
  | "tombstone";

const BASE = "M6 21 V10 C6 6 8.5 4 12 4 C15.5 4 18 6 18 10 V21 Z";

export function ToastSpecimen({
  variant,
  className = "",
}: {
  variant: ToastVariant;
  className?: string;
}) {
  if (variant === "tombstone") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M6 21 V10 C6 6 8.5 4 12 4 C15.5 4 18 6 18 10 V21 Z" />
        <path d="M3 21 H21" />
        <path d="M12 8 V14 M9.5 10.5 H14.5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={BASE} />
      <path d="M6 18 H18" />

      {variant === "mould" && (
        <>
          <circle cx="10" cy="11" r="1" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="13.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="11.5" cy="16" r="0.6" fill="currentColor" stroke="none" />
        </>
      )}

      {variant === "burnt" && (
        <>
          <path
            d="M6 10 C6 6 8.5 4 12 4 C15.5 4 18 6 18 10 Z"
            fill="currentColor"
            fillOpacity="0.28"
            stroke="none"
          />
          <path d="M9 8 L10 9 M13.5 7 L14.5 8" />
        </>
      )}

      {variant === "crumbs" && (
        <>
          <circle cx="20" cy="18.5" r="0.7" fill="currentColor" stroke="none" />
          <circle cx="21.5" cy="20.5" r="0.5" fill="currentColor" stroke="none" />
          <circle cx="19" cy="21" r="0.4" fill="currentColor" stroke="none" />
          <path d="M14.5 21 H18" />
        </>
      )}

      {variant === "bitten" && (
        <circle cx="18" cy="6" r="3.2" fill="#121212" />
      )}

      {variant === "cracked" && (
        <path d="M9.5 7 L12.5 11 L9.5 14 L12.5 18" />
      )}

      {variant === "stale" && (
        <path d="M9 11 H13 M9 14 H14.5 M9 17 H12" />
      )}

      {variant === "halved" && (
        <>
          <path d="M12 4 V21" />
          <path d="M12 5 L13.5 6.5" />
        </>
      )}

      {variant === "cooked" && (
        <>
          <path
            d="M6 10 C6 6 8.5 4 12 4 C15.5 4 18 6 18 10 Z"
            fill="currentColor"
            fillOpacity="0.35"
            stroke="none"
          />
          <circle cx="9.5" cy="12" r="1" fill="currentColor" stroke="none" />
          <circle cx="14" cy="14" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="11" cy="17" r="0.7" fill="currentColor" stroke="none" />
          <path d="M15 8 L16 9" />
        </>
      )}

      {variant === "undecided" && (
        <>
          <path d="M12 6 V20" strokeDasharray="2 2" />
          <circle cx="9.5" cy="12" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="9" cy="16" r="0.6" fill="currentColor" stroke="none" />
        </>
      )}

      {variant === "misfit" && (
        <>
          <path d="M18 11 H22 V15 H18 Z" />
          <circle cx="19.5" cy="13" r="0.5" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
}

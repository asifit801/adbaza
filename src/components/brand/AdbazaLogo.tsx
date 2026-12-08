type LogoVariant = "wordmark" | "mark" | "badge";

type AdbazaLogoProps = {
  variant?: LogoVariant;
  className?: string;
  /** Show the small A-mark beside the wordmark (nav default). */
  withMark?: boolean;
};

/**
 * Primary brand lockup: wordmark with bright accent on “baza”.
 * Optional mark/badge variants remain for selection / marketing.
 */
export function AdbazaLogo({
  variant = "wordmark",
  className = "",
  withMark = false,
}: AdbazaLogoProps) {
  if (variant === "mark") {
    return (
      <span className={`adbaza-logo adbaza-logo--mark ${className}`.trim()} aria-hidden>
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-svg">
          <path
            d="M16 3.5 4.5 27h5.2l1.85-4.1h9.9L23.3 27H28.5L16 3.5Z"
            fill="currentColor"
          />
          <path d="M13.35 17.6h5.3l-2.65-5.9-2.65 5.9Z" fill="var(--paper)" />
          <path
            d="M7.2 27h17.6"
            stroke="var(--ink)"
            strokeWidth="2.2"
            strokeLinecap="square"
          />
        </svg>
      </span>
    );
  }

  if (variant === "badge") {
    return (
      <span className={`adbaza-logo adbaza-logo--badge ${className}`.trim()} aria-hidden>
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-svg">
          <rect x="2" y="2" width="60" height="60" rx="8" fill="var(--ink)" />
          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="8"
            stroke="var(--accent)"
            strokeWidth="3"
          />
          <text
            x="32"
            y="39"
            textAnchor="middle"
            fill="var(--paper)"
            fontFamily="var(--font-display)"
            fontSize="22"
            fontWeight="800"
            letterSpacing="-0.05em"
          >
            <tspan fill="var(--paper)">Ad</tspan>
            <tspan fill="var(--accent)">b</tspan>
          </text>
        </svg>
      </span>
    );
  }

  return (
    <span className={`adbaza-logo adbaza-logo--wordmark ${className}`.trim()}>
      {withMark ? (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="logo-svg logo-mark-inline"
          aria-hidden
        >
          <path
            d="M16 3.5 4.5 27h5.2l1.85-4.1h9.9L23.3 27H28.5L16 3.5Z"
            fill="currentColor"
          />
          <path d="M13.35 17.6h5.3l-2.65-5.9-2.65 5.9Z" fill="var(--paper)" />
          <path
            d="M7.2 27h17.6"
            stroke="var(--ink)"
            strokeWidth="2.2"
            strokeLinecap="square"
          />
        </svg>
      ) : null}
      <span className="brand-wordmark" aria-hidden>
        <span className="brand-ad">Ad</span>
        <span className="brand-baza">baza</span>
      </span>
    </span>
  );
}

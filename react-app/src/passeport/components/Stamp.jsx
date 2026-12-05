import { useId } from "react";

/** Tampon rond SVG net (DESIGN.md 11.2.2) : texte sur chemin, sans date. */
export default function Stamp({ variant = "paper", size = 140, className = "", ...rest }) {
  const uid = useId().replace(/:/g, "");
  const dark = variant === "ink";
  const disc = dark ? "var(--pa-encre)" : "var(--pa-papier)";
  const text = dark ? "var(--pa-papier)" : "var(--pa-encre)";
  const line = dark ? "var(--pa-papier)" : "var(--pa-encre)";
  return (
    <svg
      className={`pa-stamp ${className}`}
      viewBox="0 0 200 200"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <defs>
        <linearGradient id={`g${uid}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#1E7F74" />
          <stop offset="1" stopColor="#B9893B" />
        </linearGradient>
        <path id={`c${uid}`} d="M100 100 m-72 0 a72 72 0 1 1 144 0 a72 72 0 1 1 -144 0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill={disc} />
      <circle cx="100" cy="100" r="96" fill="none" stroke={line} strokeWidth="1" />
      <circle cx="100" cy="100" r="88" fill="none" stroke={`url(#g${uid})`} strokeWidth="2" />
      <text
        fill={text}
        fontFamily="var(--pa-font-text)"
        fontWeight="700"
        fontSize="13"
        letterSpacing="2.34"
      >
        <textPath href={`#c${uid}`}>CABINET BADIROU · PARIS 17e ·</textPath>
      </text>
    </svg>
  );
}

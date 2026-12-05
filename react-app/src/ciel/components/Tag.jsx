/** Étiquette : `photo` / `ciel` (translucide sur image) ou `cerclee` (sur fond clair ou sombre). */
export default function Tag({ variant = "cerclee", children, className = "" }) {
  return <span className={`cl-tag cl-tag--${variant}${className ? ` ${className}` : ""}`}>{children}</span>;
}

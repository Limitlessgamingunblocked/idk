type P = { size?: number; className?: string };

/** The Hugo + Dean mark: a disc with a plus. Colours come from CSS. */
export function Mark({ size = 18, className }: P) {
  return (
    <svg aria-hidden="true" className={className} height={size} viewBox="0 0 100 100" width={size}>
      <circle className="mark-disc" cx="50" cy="50" r="50" />
      <path className="mark-plus" d="M41 20h18v21h21v18H59v21H41V59H20V41h21z" />
    </svg>
  );
}
export function Plus({ size = 12, className }: P) {
  return (
    <svg aria-hidden="true" className={className} height={size} viewBox="0 0 16 16" width={size}>
      <path d="M6.75 0h2.5v6.75H16v2.5H9.25V16h-2.5V9.25H0v-2.5h6.75z" fill="currentColor" />
    </svg>
  );
}
export function Arrow({ size = 14, className }: P) {
  return (
    <svg aria-hidden="true" className={className} height={size} viewBox="0 0 16 16" width={size}>
      <path d="M3 13 12 4M5 3.5h7.5V11" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
export function Play({ size = 12, className }: P) {
  return (
    <svg aria-hidden="true" className={className} height={size} viewBox="0 0 16 16" width={size}>
      <path d="M4 2v12l10-6z" fill="currentColor" />
    </svg>
  );
}
export function Note({ size = 12, className }: P) {
  return (
    <svg aria-hidden="true" className={className} height={size} viewBox="0 0 16 16" width={size}>
      <path d="M6 2h7v2.5H8V11a2.5 2.5 0 1 1-2-2.45z" fill="currentColor" />
    </svg>
  );
}
export function Moon({ size = 12, className }: P) {
  return (
    <svg aria-hidden="true" className={className} height={size} viewBox="0 0 16 16" width={size}>
      <path d="M10.5 1.5a6.5 6.5 0 1 0 4 9.6A5.5 5.5 0 0 1 10.5 1.5z" fill="currentColor" />
    </svg>
  );
}

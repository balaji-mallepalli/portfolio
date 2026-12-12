/**
 * A line icon for LeetCode in the same style as the lucide icons beside it (lucide has no
 * brand icon for it): the bracket and bar of LeetCode's mark, drawn as strokes.
 */
export function LeetCodeIcon({ size = 18, strokeWidth = 1.5, className }: { size?: number; strokeWidth?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14.5 2 5.3 11a1.5 1.5 0 0 0 0 2l5.6 5.7a2.6 2.6 0 0 0 3.6 0l2.5-2.4" />
      <path d="M17.5 7.3 14.5 4.5" />
      <path d="M10.5 12.3h9" />
    </svg>
  );
}

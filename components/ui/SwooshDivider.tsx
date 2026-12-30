export function SwooshDivider({
  className = "w-28 h-3",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 14"
      fill="none"
      className={className}
    >
      <path
        d="M2 10C42 2 98 2 158 9"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

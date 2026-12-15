export function Mark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 36" className={className} aria-hidden="true">
      <path
        className="mark-draw"
        d="M16 2.5 28 7.2V16.4c0 8.2-5.2 13.6-12 16.1C9.2 30 4 24.6 4 16.4V7.2L16 2.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path className="mark-draw mark-draw-late" d="M16 11.2v12.2M10.6 17.3h10.8" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function BrandMark({ small = false }: { small?: boolean }) {
  if (small) {
    return <span className="brand-mark brand-mark-sm" aria-hidden="true" />;
  }
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
        <path
          d="M4 5.5A2.5 2.5 0 0 1 6.5 3h9A2.5 2.5 0 0 1 18 5.5v6A2.5 2.5 0 0 1 15.5 14H10l-4 3.2V14H6.5A2.5 2.5 0 0 1 4 11.5v-6Z"
          fill="currentColor"
        />
        <path
          d="M19.5 8.5A1.5 1.5 0 0 1 21 10v5.5a2 2 0 0 1-2 2h-.5v2.6L15.4 17.5h-4a1.5 1.5 0 0 1-1.4-1h5.5a4 4 0 0 0 4-4v-4Z"
          fill="currentColor"
          opacity="0.62"
        />
      </svg>
    </span>
  );
}

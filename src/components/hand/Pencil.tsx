/** A yellow school pencil with its tip at 0,0. */
export function Pencil() {
  return (
    <g className="pencil" strokeLinejoin="round">
      <path d="M0 0 L-9 -24 H9 Z" fill="var(--color-chalk)" />
      <path d="M0 0 L-3.4 -9 H3.4 Z" fill="var(--color-onfill-dark)" />
      <path d="M-9 -24 H9 V-92 H-9 Z" fill="var(--color-fill-mentorship)" />
      <path d="M-3 -24 H3 V-92 H-3 Z" fill="var(--color-highlight)" />
      <path d="M-9 -92 H9 V-102 H-9 Z" fill="var(--color-edge)" />
      <path
        d="M-9 -102 H9 V-112 Q9 -118 0 -118 Q-9 -118 -9 -112 Z"
        fill="var(--color-margin)"
      />
    </g>
  );
}

/** SVG filters that roughen drawn lines: pen on paper, chalk on a board. */
export function InkFilters() {
  return (
    <svg aria-hidden className="absolute size-0">
      <filter id="ink" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.035"
          numOctaves="2"
          seed="4"
          result="n"
        />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="4" />
      </filter>
      <filter id="chalk" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.7"
          numOctaves="3"
          seed="8"
          result="grain"
        />
        <feColorMatrix
          in="grain"
          type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 2.3"
          result="holes"
        />
        <feComposite in="SourceGraphic" in2="holes" operator="in" result="c" />
        <feDisplacementMap in="c" in2="grain" scale="3" />
      </filter>
    </svg>
  );
}

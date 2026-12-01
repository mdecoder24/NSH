import { memberIcons } from "@/components/sections/memberIcons";
import { Reveal } from "@/components/ui/Reveal";

const size = 560;
const centre = size / 2;
const tones = ["text-primary", "text-accent", "text-growth", "text-ink"];

const nodes = memberIcons.map((Icon, i) => {
  const angle = (i / memberIcons.length) * Math.PI * 2 - Math.PI / 2;
  const at = (r: number) => ({
    x: Math.round(centre + Math.cos(angle) * r),
    y: Math.round(centre + Math.sin(angle) * r),
  });
  return {
    Icon,
    tone: tones[i % tones.length],
    key: i,
    outer: at(228),
    inner: at(64),
  };
});

/** Decorative drawing of twelve professions meeting in one circle; the member cards carry the text. */
export function ProfessionNetwork() {
  return (
    <Reveal>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden
        className="route-draw mx-auto w-full max-w-xl"
      >
        <circle
          cx={centre}
          cy={centre}
          r={228}
          fill="none"
          className="text-line"
          stroke="currentColor"
          strokeWidth={2}
        />
        {nodes.map(({ key, tone, outer, inner }) => (
          <path
            key={key}
            d={`M${inner.x} ${inner.y} L${outer.x} ${outer.y}`}
            className={tone}
            stroke="currentColor"
            strokeWidth={6}
          />
        ))}
        {nodes.map(({ key, tone, outer, Icon }) => (
          <g key={key}>
            <circle
              cx={outer.x}
              cy={outer.y}
              r={36}
              fill="white"
              className={tone}
              stroke="currentColor"
              strokeWidth={6}
            />
            <Icon
              x={outer.x - 16}
              y={outer.y - 16}
              width={32}
              height={32}
              strokeWidth={1.75}
              className="text-ink"
            />
          </g>
        ))}
        <circle
          cx={centre}
          cy={centre}
          r={78}
          fill="white"
          className="text-ink"
          stroke="currentColor"
          strokeWidth={8}
        />
        <text
          x={centre}
          y={centre - 4}
          textAnchor="middle"
          className="fill-current font-display font-extrabold text-ink"
          fontSize={26}
        >
          SkillUp
        </text>
        <text
          x={centre}
          y={centre + 26}
          textAnchor="middle"
          className="fill-current font-display font-extrabold text-ink"
          fontSize={26}
        >
          Circle
        </text>
      </svg>
    </Reveal>
  );
}

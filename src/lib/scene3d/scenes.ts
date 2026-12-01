import {
  roundedBox,
  sphere,
  torus,
  tube,
  type Mesh,
} from "@/lib/scene3d/geometry";
import {
  multiply,
  place,
  rotate,
  type Mat4,
  type Vec3,
} from "@/lib/scene3d/math";

export type SceneName =
  "ecosystem" | "school" | "mentorship" | "circle" | "economy" | "bharat";
export type SceneColor = "primary" | "accent" | "growth" | "ink" | "canvas";
export type Item = {
  mesh: Mesh;
  color: SceneColor;
  model: (t: number) => Mat4;
};
export type Scene = {
  items: Item[];
  target: Vec3;
  distance: number;
  height: number;
  spin: number;
  /** Sways around the front view instead of turning, so it stays readable. */
  sway?: boolean;
};

const palette: SceneColor[] = ["primary", "accent", "growth", "ink"];
const at = (p: Vec3, size = 1, yaw = 0) => {
  const m = place(p, size, yaw);
  return () => m;
};

/** Four pillars start apart, are drawn together through one ring, then open upwards. */
function ecosystem(): Scene {
  const ball = sphere();
  const items: Item[] = [];
  palette.forEach((color, i) => {
    const phase = (i / 4) * Math.PI * 2;
    const curve = (u: number): Vec3 => {
      const spread = 0.36 + 1.35 * Math.pow(Math.abs(u - 0.46) * 2, 1.7);
      const angle = phase + u * Math.PI * 1.9;
      return [
        Math.cos(angle) * spread,
        0.28 + u * 3.5 + i * 0.12 * u,
        Math.sin(angle) * spread,
      ];
    };
    items.push({ mesh: tube(curve, 0.17, 200), color, model: at([0, 0, 0]) });
    items.push({ mesh: ball, color, model: at(curve(0), 0.27) });
    items.push({ mesh: ball, color, model: at(curve(1), 0.36) });
    items.push({
      mesh: ball,
      color: "canvas",
      model: (t) => {
        const u = (t * 0.07 + 0.22 + i * 0.25) % 1;
        return place(curve(u), 0.25 * Math.min(1, Math.sin(u * Math.PI) * 5));
      },
    });
  });
  items.push({
    mesh: torus(0.82, 0.13),
    color: "canvas",
    model: at([0, 1.92, 0]),
  });
  return { items, target: [0, 1.95, 0], distance: 10, height: 1.5, spin: 0.16 };
}

/** Eight blocks for the eight skill areas, building a staircase. */
function school(): Scene {
  const block = roundedBox(1, 1, 1, 0.16);
  const items: Item[] = [];
  let n = 0;
  [1, 2, 2, 3].forEach((count, column) => {
    for (let row = 0; row < count; row++) {
      const base: Vec3 = [
        (column - 1.5) * 1.06,
        0.5 + row * 1.04,
        column === 2 ? 0.55 : 0,
      ];
      const phase = n * 0.7;
      const top = row === count - 1;
      items.push({
        mesh: block,
        color: palette[n % 4]!,
        model: (t) =>
          place(
            [
              base[0],
              base[1] + (top ? 0.06 * (1 - Math.cos(t * 1.1 + phase)) : 0),
              base[2],
            ],
            1,
            (column - 1.5) * 0.05,
          ),
      });
      n++;
    }
  });
  items.push({
    mesh: sphere(),
    color: "canvas",
    model: (t) =>
      place([1.59, 3.66 + 0.1 * Math.abs(Math.sin(t * 1.4)), 0], 0.4),
  });
  return { items, target: [0, 1.65, 0], distance: 9.4, height: 2.2, spin: 0 };
}

/** Two linked rings: the learner and the mentor, with knowledge travelling around both. */
function mentorship(): Scene {
  const ring = torus(1.25, 0.3);
  const lean = rotate(Math.PI / 2 - 0.25, 0.2);
  const cross = rotate(0.35, 0.5);
  const left = multiply(place([-0.72, 1.85, 0]), lean);
  const right = multiply(place([0.72, 1.85, 0]), cross);
  const ball = sphere();
  const around = (m: Mat4, a: number): Vec3 => {
    const x = Math.cos(a) * 1.25;
    const z = Math.sin(a) * 1.25;
    return [
      m[0]! * x + m[8]! * z + m[12]!,
      m[1]! * x + m[9]! * z + m[13]!,
      m[2]! * x + m[10]! * z + m[14]!,
    ];
  };
  return {
    items: [
      { mesh: ring, color: "primary", model: () => left },
      { mesh: ring, color: "accent", model: () => right },
      {
        mesh: ball,
        color: "canvas",
        model: (t) => place(around(left, t * 0.6 + 2.4), 0.42),
      },
      {
        mesh: ball,
        color: "growth",
        model: (t) => place(around(right, -t * 0.6 - 0.6), 0.42),
      },
    ],
    target: [0, 1.7, 0],
    distance: 8.6,
    height: 1.7,
    spin: 0.18,
  };
}

/** Twelve member types around one circle. */
function circle(): Scene {
  const ball = sphere();
  const items: Item[] = [
    { mesh: ball, color: "canvas", model: at([0, 1.5, 0], 0.78) },
    { mesh: torus(2.15, 0.06), color: "canvas", model: at([0, 1.5, 0]) },
  ];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const y = 1.5;
    const lift = 0.14 * Math.sin(a * 3);
    const end: Vec3 = [Math.cos(a) * 2.15, y, Math.sin(a) * 2.15];
    const color = palette[i % 4]!;
    items.push({
      mesh: tube((u) => [end[0] * u, y, end[2] * u], 0.07, 6, 14),
      color,
      model: at([0, 0, 0]),
    });
    items.push({
      mesh: ball,
      color,
      model: (t) =>
        place(
          [end[0], y + lift * Math.sin(t * 1.2 + i), end[2]],
          i % 3 === 0 ? 0.4 : 0.3,
        ),
    });
  }
  return { items, target: [0, 1.3, 0], distance: 9.4, height: 3.6, spin: 0.2 };
}

/** Five rising steps, Skills to Growth, with a ball hopping up them. */
function economy(): Scene {
  const colors: SceneColor[] = [
    "ink",
    "primary",
    "primary",
    "accent",
    "growth",
  ];
  const heights = [0.6, 1.15, 1.7, 2.25, 2.8];
  const x = (i: number) => (i - 2) * 0.96;
  const items: Item[] = heights.map((h, i) => ({
    mesh: roundedBox(0.86, h, 0.95, 0.15),
    color: colors[i]!,
    model: at([x(i), h / 2, 0]),
  }));
  items.push({
    mesh: sphere(),
    color: "canvas",
    model: (t) => {
      const cycle = (t * 0.75 + 4) % 6;
      const i = Math.min(4, Math.floor(cycle));
      const f = cycle - Math.floor(cycle);
      const size =
        cycle > 5 ? 0.36 * (1 - f) : cycle < 0.3 ? 0.36 * (cycle / 0.3) : 0.36;
      const next = Math.min(4, i + 1);
      const k = cycle > 4 ? 0 : f * f * (3 - 2 * f);
      const ground = heights[i]! + (heights[next]! - heights[i]!) * k;
      return place(
        [
          x(i) + (x(next) - x(i)) * k,
          ground + 0.36 + Math.sin(k * Math.PI) * 0.55,
          0,
        ],
        Math.max(size, 0.001),
      );
    },
  });
  return { items, target: [0, 1.55, 0], distance: 9.2, height: 2, spin: 0 };
}

type Digit = {
  color: SceneColor;
  nodes: [number, number][];
  links: [number, number][];
};

const chain = (n: number): [number, number][] =>
  Array.from({ length: n - 1 }, (_, i) => [i, i + 1]);

const digits: Digit[] = [
  {
    color: "accent",
    nodes: [
      [0, 1.6],
      [0.25, 2.1],
      [0.75, 2.25],
      [1.2, 1.95],
      [1.2, 1.45],
      [0.85, 0.95],
      [0.42, 0.48],
      [0, 0],
      [0.65, 0],
      [1.3, 0],
    ],
    links: chain(10),
  },
  {
    color: "primary",
    nodes: Array.from({ length: 10 }, (_, i): [number, number] => {
      const a = (i / 10) * Math.PI * 2;
      return [0.65 + Math.sin(a) * 0.65, 1.12 + Math.cos(a) * 1.12];
    }),
    links: [...chain(10), [9, 0]],
  },
  {
    color: "primary",
    nodes: [
      [1, 0],
      [1, 0.65],
      [1, 1.45],
      [1, 2.25],
      [0.5, 1.45],
      [0, 0.65],
      [0.5, 0.65],
      [1.4, 0.65],
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 1],
      [1, 7],
    ],
  },
  {
    color: "growth",
    nodes: [
      [0, 2.25],
      [0.65, 2.25],
      [1.3, 2.25],
      [1.02, 1.5],
      [0.74, 0.75],
      [0.46, 0],
    ],
    links: chain(6),
  },
];

/** A community of linked people; the network above them reads 2047. */
function bharat(): Scene {
  const ball = sphere(20, 28);
  const items: Item[] = [];
  const ends: Vec3[] = [];
  digits.forEach(({ color, nodes, links }, d) => {
    const spots = nodes.map(([x, y]): Vec3 => [
      -3.75 + d * 2.05 + x,
      1.6 + y,
      -0.6,
    ]);
    spots.forEach((p, i) => {
      ends.push(p);
      items.push({
        mesh: ball,
        color,
        model: (t) => place(p, 0.2 + 0.025 * Math.sin(t * 1.6 + i + d * 2)),
      });
    });
    for (const [a, b] of links) {
      const from = spots[a]!;
      const to = spots[b]!;
      const line = (u: number): Vec3 => [
        from[0] + (to[0] - from[0]) * u,
        from[1] + (to[1] - from[1]) * u,
        from[2],
      ];
      items.push({ mesh: tube(line, 0.1, 3, 16), color, model: at([0, 0, 0]) });
    }
  });

  const body = roundedBox(0.52, 0.72, 0.4, 0.19);
  const tones: SceneColor[] = ["accent", "ink", "primary", "growth"];
  const people = Array.from({ length: 8 }, (_, i): Vec3 => {
    const k = (i - 3.5) / 3.5;
    return [k * 3.7, 0, 1.15 - k * k * 0.75];
  });
  people.forEach((p, i) => {
    const color = tones[i % tones.length]!;
    const hop = (t: number) => 0.05 * (1 - Math.cos(t * 1.5 + i * 0.8));
    items.push({
      mesh: body,
      color,
      model: (t) => place([p[0], 0.36 + hop(t), p[2]]),
    });
    items.push({
      mesh: ball,
      color,
      model: (t) => place([p[0], 0.96 + hop(t), p[2]], 0.23),
    });
    const next = people[i + 1];
    if (!next) return;
    const arc = (u: number): Vec3 => [
      p[0] + (next[0] - p[0]) * u,
      0.5 + Math.sin(u * Math.PI) * 0.12,
      p[2] + (next[2] - p[2]) * u,
    ];
    items.push({
      mesh: tube(arc, 0.055, 14, 12),
      color: "canvas",
      model: at([0, 0, 0]),
    });
  });

  // Knowledge rises from the people into the network.
  const goals = [7, 9, 14, 15, 20, 27, 33, 33];
  people.forEach((p, i) => {
    const goal = ends[goals[i]!]!;
    items.push({
      mesh: ball,
      color: "canvas",
      model: (t) => {
        const u = (t * 0.22 + i * 0.37) % 1;
        const size = 0.11 * Math.min(1, Math.sin(u * Math.PI) * 3);
        return place(
          [
            p[0] + (goal[0] - p[0]) * u,
            1.2 + (goal[1] - 1.2) * u,
            p[2] + (goal[2] - p[2]) * u,
          ],
          Math.max(size, 0.001),
        );
      },
    });
  });
  return {
    items,
    target: [0, 1.9, 0],
    distance: 8.6,
    height: 1.5,
    spin: 0,
    sway: true,
  };
}

export const scenes: Record<SceneName, () => Scene> = {
  ecosystem,
  school,
  mentorship,
  circle,
  economy,
  bharat,
};

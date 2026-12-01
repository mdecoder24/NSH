import {
  add,
  cross,
  dot,
  normalise,
  scale,
  sub,
  type Vec3,
} from "@/lib/scene3d/math";

export type Mesh = { vertices: number[]; indices: number[] };

function grid(mesh: Mesh, rows: number, columns: number) {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++) {
      const a = r * (columns + 1) + c;
      const b = a + columns + 1;
      mesh.indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  return mesh;
}

export function sphere(rows = 28, columns = 40): Mesh {
  const mesh: Mesh = { vertices: [], indices: [] };
  for (let r = 0; r <= rows; r++) {
    const v = (r / rows) * Math.PI;
    for (let c = 0; c <= columns; c++) {
      const u = (c / columns) * Math.PI * 2;
      const n: Vec3 = [
        Math.sin(v) * Math.cos(u),
        Math.cos(v),
        Math.sin(v) * Math.sin(u),
      ];
      mesh.vertices.push(...n, ...n);
    }
  }
  return grid(mesh, rows, columns);
}

/** Sweeps a circle along a curve with a twist-free frame. */
export function tube(
  curve: (u: number) => Vec3,
  radius: number,
  steps = 160,
  sides = 22,
): Mesh {
  const mesh: Mesh = { vertices: [], indices: [] };
  const tangentAt = (u: number) =>
    normalise(sub(curve(u + 0.002), curve(u - 0.002)));
  let tangent = tangentAt(0);
  let normal = normalise(
    cross(tangent, Math.abs(tangent[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]),
  );
  for (let s = 0; s <= steps; s++) {
    const u = s / steps;
    tangent = tangentAt(u);
    normal = normalise(sub(normal, scale(tangent, dot(normal, tangent))));
    const binormal = cross(tangent, normal);
    const centre = curve(u);
    for (let k = 0; k <= sides; k++) {
      const a = (k / sides) * Math.PI * 2;
      const n = add(scale(normal, Math.cos(a)), scale(binormal, Math.sin(a)));
      mesh.vertices.push(...add(centre, scale(n, radius)), ...n);
    }
  }
  return grid(mesh, steps, sides);
}

export function torus(ring: number, radius: number): Mesh {
  return tube(
    (u) => [
      Math.cos(u * Math.PI * 2) * ring,
      0,
      Math.sin(u * Math.PI * 2) * ring,
    ],
    radius,
    120,
    28,
  );
}

export function roundedBox(
  width: number,
  height: number,
  depth: number,
  radius: number,
): Mesh {
  const mesh: Mesh = { vertices: [], indices: [] };
  const half: Vec3 = [width / 2, height / 2, depth / 2];
  const n = 14;
  const faces: [Vec3, Vec3, Vec3][] = [
    [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ],
    [
      [-1, 0, 0],
      [0, 0, 1],
      [0, 1, 0],
    ],
    [
      [0, 1, 0],
      [0, 0, 1],
      [1, 0, 0],
    ],
    [
      [0, -1, 0],
      [1, 0, 0],
      [0, 0, 1],
    ],
    [
      [0, 0, 1],
      [1, 0, 0],
      [0, 1, 0],
    ],
    [
      [0, 0, -1],
      [0, 1, 0],
      [1, 0, 0],
    ],
  ];
  for (const [w, u, v] of faces) {
    const base = mesh.vertices.length / 6;
    for (let r = 0; r <= n; r++) {
      for (let c = 0; c <= n; c++) {
        const unit = add(w, add(scale(u, edge(c / n)), scale(v, edge(r / n))));
        const point: Vec3 = [
          unit[0] * half[0],
          unit[1] * half[1],
          unit[2] * half[2],
        ];
        const inner = point.map((p, i) =>
          Math.max(radius - half[i]!, Math.min(half[i]! - radius, p)),
        ) as Vec3;
        const normal = normalise(sub(point, inner));
        mesh.vertices.push(...add(inner, scale(normal, radius)), ...normal);
      }
    }
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const a = base + r * (n + 1) + c;
        mesh.indices.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1);
      }
    }
  }
  return mesh;
}

/** Packs subdivisions towards the edges, where the rounding is. */
function edge(t: number) {
  return Math.sin((t - 0.5) * Math.PI);
}

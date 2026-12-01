export type Vec3 = [number, number, number];
export type Mat4 = Float32Array;

export const add = (a: Vec3, b: Vec3): Vec3 => [
  a[0] + b[0],
  a[1] + b[1],
  a[2] + b[2],
];
export const sub = (a: Vec3, b: Vec3): Vec3 => [
  a[0] - b[0],
  a[1] - b[1],
  a[2] - b[2],
];
export const scale = (a: Vec3, s: number): Vec3 => [
  a[0] * s,
  a[1] * s,
  a[2] * s,
];
export const dot = (a: Vec3, b: Vec3) =>
  a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
export const normalise = (a: Vec3): Vec3 =>
  scale(a, 1 / (Math.hypot(...a) || 1));

export function multiply(a: Mat4, b: Mat4): Mat4 {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      let sum = 0;
      for (let k = 0; k < 4; k++) sum += a[k * 4 + r]! * b[c * 4 + k]!;
      out[c * 4 + r] = sum;
    }
  }
  return out;
}

export function perspective(
  fov: number,
  aspect: number,
  near: number,
  far: number,
): Mat4 {
  const f = 1 / Math.tan(fov / 2);
  const d = 1 / (near - far);
  return new Float32Array([
    f / aspect,
    0,
    0,
    0,
    0,
    f,
    0,
    0,
    0,
    0,
    (far + near) * d,
    -1,
    0,
    0,
    2 * far * near * d,
    0,
  ]);
}

export function orthographic(size: number, near: number, far: number): Mat4 {
  const d = 1 / (near - far);
  return new Float32Array([
    1 / size,
    0,
    0,
    0,
    0,
    1 / size,
    0,
    0,
    0,
    0,
    2 * d,
    0,
    0,
    0,
    (far + near) * d,
    1,
  ]);
}

export function lookAt(eye: Vec3, target: Vec3): Mat4 {
  const z = normalise(sub(eye, target));
  const x = normalise(cross([0, 1, 0], z));
  const y = cross(z, x);
  return new Float32Array([
    x[0],
    y[0],
    z[0],
    0,
    x[1],
    y[1],
    z[1],
    0,
    x[2],
    y[2],
    z[2],
    0,
    -dot(x, eye),
    -dot(y, eye),
    -dot(z, eye),
    1,
  ]);
}

/** Rotation about Y, then translation, with uniform scale. */
export function place(position: Vec3, size = 1, yaw = 0): Mat4 {
  const c = Math.cos(yaw) * size;
  const s = Math.sin(yaw) * size;
  return new Float32Array([
    c,
    0,
    -s,
    0,
    0,
    size,
    0,
    0,
    s,
    0,
    c,
    0,
    ...position,
    1,
  ]);
}

export function rotate(pitch: number, roll: number): Mat4 {
  const [cp, sp, cr, sr] = [
    Math.cos(pitch),
    Math.sin(pitch),
    Math.cos(roll),
    Math.sin(roll),
  ];
  const x = new Float32Array([
    1,
    0,
    0,
    0,
    0,
    cp,
    sp,
    0,
    0,
    -sp,
    cp,
    0,
    0,
    0,
    0,
    1,
  ]);
  const z = new Float32Array([
    cr,
    sr,
    0,
    0,
    -sr,
    cr,
    0,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    0,
    1,
  ]);
  return multiply(z, x);
}

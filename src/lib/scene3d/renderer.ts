import {
  lookAt,
  multiply,
  normalise,
  orthographic,
  perspective,
  place,
  type Mat4,
  type Vec3,
} from "@/lib/scene3d/math";
import { scenes, type SceneColor, type SceneName } from "@/lib/scene3d/scenes";
import {
  depthFragment,
  depthVertex,
  fragment,
  vertex,
} from "@/lib/scene3d/shaders";
import type { Mesh } from "@/lib/scene3d/geometry";

export type SceneHandle = {
  setPlaying: (playing: boolean) => void;
  destroy: () => void;
};
export type SceneOptions = {
  still?: boolean;
  onFirstFrame?: () => void;
  onLost?: () => void;
};

const SHADOW = 1024;
const sun: Vec3 = normalise([0.5, 1, 0.55]);

function program(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const prog = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vs],
    [gl.FRAGMENT_SHADER, fs],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(prog, shader);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  const at = (name: string) => gl.getUniformLocation(prog, name);
  return { prog, at };
}

/** Reads a token so colours stay in tokens.css. */
function token(name: SceneColor): Vec3 {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d");
  if (!ctx) return [1, 1, 1];
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(
    `--color-${name}`,
  );
  ctx.fillRect(0, 0, 1, 1);
  const [r = 255, g = 255, b = 255] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

export function startScene(
  canvas: HTMLCanvasElement,
  name: SceneName,
  options: SceneOptions = {},
): SceneHandle | null {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
    preserveDrawingBuffer: Boolean(options.still),
  });
  if (!gl) return null;
  const main = program(gl, vertex, fragment);
  const depth = program(gl, depthVertex, depthFragment);
  if (!main || !depth) return null;

  const scene = scenes[name]();
  const buffers = new Map<
    Mesh,
    { vao: WebGLVertexArrayObject; count: number }
  >();
  const upload = (mesh: Mesh) => {
    const found = buffers.get(mesh);
    if (found) return found;
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array(mesh.vertices),
      gl.STATIC_DRAW,
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ELEMENT_ARRAY_BUFFER,
      new Uint16Array(mesh.indices),
      gl.STATIC_DRAW,
    );
    const entry = { vao, count: mesh.indices.length };
    buffers.set(mesh, entry);
    return entry;
  };
  const items = scene.items.map((item) => ({
    ...item,
    buffer: upload(item.mesh),
    rgb: token(item.color),
  }));
  const floor = upload({
    vertices: [
      -6, 0, -6, 0, 1, 0, 6, 0, -6, 0, 1, 0, -6, 0, 6, 0, 1, 0, 6, 0, 6, 0, 1,
      0,
    ],
    indices: [0, 2, 1, 1, 2, 3],
  });

  const shadowMap = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, shadowMap);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.DEPTH_COMPONENT24,
    SHADOW,
    SHADOW,
    0,
    gl.DEPTH_COMPONENT,
    gl.UNSIGNED_INT,
    null,
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(
    gl.TEXTURE_2D,
    gl.TEXTURE_COMPARE_MODE,
    gl.COMPARE_REF_TO_TEXTURE,
  );
  const target = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, target);
  gl.framebufferTexture2D(
    gl.FRAMEBUFFER,
    gl.DEPTH_ATTACHMENT,
    gl.TEXTURE_2D,
    shadowMap,
    0,
  );

  const lightEye: Vec3 = [sun[0] * 10, sun[1] * 10 + 1, sun[2] * 10];
  const light = multiply(orthographic(4.6, 1, 22), lookAt(lightEye, [0, 1, 0]));
  const u = {
    depthModel: depth.at("model"),
    depthLight: depth.at("light"),
    model: main.at("model"),
    view: main.at("view"),
    light: main.at("light"),
    color: main.at("color"),
    eye: main.at("eye"),
    sun: main.at("sun"),
    floor: main.at("isFloor"),
  };
  const identity = place([0, 0, 0]);
  gl.enable(gl.DEPTH_TEST);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let playing = false;
  let frame = 0;
  let time = 0;
  let last = 0;
  let first = true;
  const aim = { x: 0, y: 0 };
  const turn = { x: 0, y: 0 };
  let dragged = 0;
  let dragFrom: number | null = null;

  function resize() {
    const ratio = Math.min(
      window.devicePixelRatio || 1,
      window.innerWidth < 768 ? 1.5 : 2,
    );
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
  }

  function draw() {
    if (!gl || !main || !depth) return;
    resize();
    // The model group turns, so light and shadow stay put.
    const angle = scene.sway
      ? Math.sin(time * 0.45) * 0.13 +
        Math.max(-0.6, Math.min(0.6, turn.x * 0.6 + dragged))
      : time * scene.spin + turn.x + dragged;
    const spin = place([0, 0, 0], 1, angle);
    const models: Mat4[] = items.map((item) =>
      multiply(spin, item.model(time)),
    );

    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.viewport(0, 0, SHADOW, SHADOW);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(depth.prog);
    gl.uniformMatrix4fv(u.depthLight, false, light);
    items.forEach((item, i) => {
      gl.uniformMatrix4fv(u.depthModel, false, models[i]!);
      gl.bindVertexArray(item.buffer.vao);
      gl.drawElements(gl.TRIANGLES, item.buffer.count, gl.UNSIGNED_SHORT, 0);
    });

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const eye: Vec3 = [
      0,
      scene.target[1] + scene.height + turn.y,
      scene.distance,
    ];
    const view = multiply(
      perspective(0.62, canvas.width / canvas.height, 0.5, 40),
      lookAt(eye, scene.target),
    );
    gl.useProgram(main.prog);
    gl.bindTexture(gl.TEXTURE_2D, shadowMap);
    gl.uniformMatrix4fv(u.view, false, view);
    gl.uniformMatrix4fv(u.light, false, light);
    gl.uniform3fv(u.eye, eye);
    gl.uniform3fv(u.sun, sun);
    gl.uniform1f(u.floor, 0);
    items.forEach((item, i) => {
      gl.uniformMatrix4fv(u.model, false, models[i]!);
      gl.uniform3fv(u.color, item.rgb);
      gl.bindVertexArray(item.buffer.vao);
      gl.drawElements(gl.TRIANGLES, item.buffer.count, gl.UNSIGNED_SHORT, 0);
    });
    gl.enable(gl.BLEND);
    gl.uniform1f(u.floor, 1);
    gl.uniformMatrix4fv(u.model, false, identity);
    gl.bindVertexArray(floor.vao);
    gl.drawElements(gl.TRIANGLES, floor.count, gl.UNSIGNED_SHORT, 0);
    gl.disable(gl.BLEND);
    if (first) {
      first = false;
      options.onFirstFrame?.();
    }
  }

  function loop(now: number) {
    const step = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += step;
    const ease = 1 - Math.exp(-step * 5);
    const scroll = scene.sway ? 0 : window.scrollY * 0.0016;
    turn.x += (aim.x + scroll - turn.x) * ease;
    if (scene.sway && dragFrom === null) dragged *= Math.exp(-step * 2);
    turn.y += (aim.y - turn.y) * ease;
    draw();
    frame = requestAnimationFrame(loop);
  }

  const events = new AbortController();
  const { signal } = events;
  if (!options.still) {
    window.addEventListener(
      "pointermove",
      (e) => {
        if (dragFrom !== null) {
          dragged += (e.clientX - dragFrom) * 0.008;
          dragFrom = e.clientX;
        } else if (e.pointerType === "mouse") {
          aim.x = (e.clientX / window.innerWidth - 0.5) * 0.5;
          aim.y = (e.clientY / window.innerHeight - 0.5) * 1.1;
        }
      },
      { passive: true, signal },
    );
    canvas.addEventListener(
      "pointerdown",
      (e) => {
        dragFrom = e.clientX;
      },
      { signal },
    );
    for (const type of ["pointerup", "pointercancel"] as const)
      window.addEventListener(
        type,
        () => {
          dragFrom = null;
        },
        { signal },
      );
  }
  canvas.addEventListener(
    "webglcontextlost",
    () => {
      cancelAnimationFrame(frame);
      options.onLost?.();
    },
    { signal },
  );

  if (options.still) draw();

  return {
    setPlaying(next) {
      if (next === playing || options.still) return;
      playing = next;
      cancelAnimationFrame(frame);
      if (next) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    },
    destroy() {
      cancelAnimationFrame(frame);
      events.abort();
      for (const { vao } of buffers.values()) gl.deleteVertexArray(vao);
      gl.deleteTexture(shadowMap);
      gl.deleteFramebuffer(target);
      gl.deleteProgram(main.prog);
      gl.deleteProgram(depth.prog);
    },
  };
}

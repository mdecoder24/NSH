export const depthVertex = `#version 300 es
layout(location=0) in vec3 position;
uniform mat4 model, light;
void main() { gl_Position = light * model * vec4(position, 1.0); }`;

export const depthFragment = `#version 300 es
precision mediump float;
void main() {}`;

export const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
uniform mat4 model, view, light;
out vec3 vWorld, vNormal;
out vec4 vLight;
void main() {
  vec4 world = model * vec4(position, 1.0);
  vWorld = world.xyz;
  vNormal = mat3(model) * normal;
  vLight = light * world;
  gl_Position = view * world;
}`;

export const fragment = `#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 vWorld, vNormal;
in vec4 vLight;
uniform vec3 color, eye, sun;
uniform float isFloor;
uniform sampler2DShadow shadowMap;
out vec4 result;

float lit(float radius) {
  vec3 p = vLight.xyz / vLight.w * 0.5 + 0.5;
  if (any(lessThan(p, vec3(0.0))) || any(greaterThan(p, vec3(1.0)))) return 1.0;
  float sum = 0.0;
  float turn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2832;
  for (int i = 0; i < 32; i++) {
    float r = sqrt((float(i) + 0.5) / 32.0) * radius;
    float a = float(i) * 2.39996 + turn;
    sum += texture(shadowMap, vec3(p.xy + vec2(cos(a), sin(a)) * r, p.z - 0.004));
  }
  return sum / 32.0;
}

void main() {
  if (isFloor > 0.5) {
    float fade = 1.0 - smoothstep(1.6, 4.6, length(vWorld.xz));
    result = vec4(0.04, 0.06, 0.16, 1.0) * (1.0 - lit(0.032)) * 0.26 * fade;
    return;
  }
  vec3 n = normalize(vNormal);
  vec3 v = normalize(eye - vWorld);
  vec3 h = normalize(sun + v);
  vec3 r = reflect(-v, n);
  float shade = mix(0.28, 1.0, lit(0.008));
  float direct = max(dot(n, sun), 0.0) * shade;
  float sky = n.y * 0.5 + 0.5;
  float ground = smoothstep(-0.2, 1.2, vWorld.y);
  vec3 ambient = mix(vec3(0.42, 0.43, 0.48), vec3(0.74, 0.76, 0.8), sky) * mix(0.72, 1.0, ground);
  vec3 base = pow(color, vec3(2.2));
  float pale = smoothstep(0.75, 1.0, min(base.r, min(base.g, base.b)));
  base = mix(base, vec3(0.56, 0.6, 0.69), pale);
  vec3 c = base * (ambient * 0.75 + direct * 0.85);
  float softbox = smoothstep(0.62, 0.86, r.y) * smoothstep(0.95, 0.35, abs(r.x));
  float rim = pow(1.0 - max(dot(n, v), 0.0), 4.0);
  float gloss = 1.0 - pale * 0.75;
  c += (softbox * 0.2 + rim * 0.28 + pow(max(dot(n, h), 0.0), 90.0) * 0.5 * shade) * gloss;
  c = c / (1.0 + max(c - 0.8, 0.0) * 0.45);
  result = vec4(pow(c, vec3(1.0 / 2.2)), 1.0);
}`;

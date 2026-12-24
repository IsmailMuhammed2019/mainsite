import type { RosetteBands, RosetteRenderer } from "@/types";

const STEPS = 480;
const TAU = Math.PI * 2;
const DRIFT = 0.44; // how fast the lines travel, in radians a second
const MORPH_RATE = 4.5; // higher settles sooner
const PARALLAX = 0.07; // how far the pointer moves the front band
const MAX_PIXEL_RATIO = 2;

/** One instance per line. Each line is a ribbon worked out entirely on the graphics card. */
const vertexShader = (shapeCount: number) => `#version 300 es
uniform vec4 shapes[${shapeCount}]; // radius, wave height, waves, lines
uniform float weights[${shapeCount}];
uniform float phase, extent, halfWidth;
uniform vec2 offset;
void main() {
  float angle = float(gl_VertexID / 2) / ${STEPS}.0 * ${TAU};
  float side = float(gl_VertexID % 2) * 2.0 - 1.0;
  float r = 0.0, slope = 0.0;
  for (int i = 0; i < ${shapeCount}; i++) {
    vec4 shape = shapes[i];
    // Shapes with fewer lines repeat theirs, which lands exactly on top.
    float wave = shape.z * angle + float(gl_InstanceID) / max(shape.w, 1.0) * ${TAU} + phase;
    r += weights[i] * (shape.x + shape.y * sin(wave));
    slope += weights[i] * shape.y * shape.z * cos(wave);
  }
  vec2 outward = vec2(cos(angle), sin(angle));
  vec2 around = vec2(-outward.y, outward.x);
  vec2 along = normalize(slope * outward + r * around);
  vec2 point = r * outward + vec2(-along.y, along.x) * side * halfWidth;
  gl_Position = vec4(point / extent + offset, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision mediump float;
uniform vec3 color;
out vec4 result;
void main() { result = vec4(color, 1.0); }`;

function createProgram(gl: WebGL2RenderingContext, shapeCount: number): WebGLProgram | null {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader(shapeCount)],
    [gl.FRAGMENT_SHADER, FRAGMENT_SHADER],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/**
 * Draws a rosette whose lines drift, that leans towards the pointer and that
 * morphs between patterns. It only works while the canvas is on screen.
 * The colour is the canvas's CSS color. Returns null without WebGL 2.
 */
export function createRosetteRenderer(
  canvas: HTMLCanvasElement,
  patterns: readonly RosetteBands[],
  initial: number,
  lineWidth: number,
): RosetteRenderer | null {
  const gl = canvas.getContext("webgl2", { antialias: true });
  const program = gl && createProgram(gl, patterns.length);
  if (!gl || !program) return null;

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const locations = {
    shapes: uniform("shapes"),
    weights: uniform("weights"),
    phase: uniform("phase"),
    extent: uniform("extent"),
    halfWidth: uniform("halfWidth"),
    offset: uniform("offset"),
    color: uniform("color"),
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const extent = (Math.max(...patterns.flat().map(([radius, height]) => radius + height)) * 1.016) / (1 - PARALLAX); // room to lean
  const weights: number[] = patterns.map((_, index) => (index === initial ? 1 : 0));
  const bands = Array.from({ length: Math.max(...patterns.map((shape) => shape.length)) }, (_, band) => ({
    shapes: patterns.flatMap((pattern) => [...(pattern[band] ?? [0, 0, 0, 0])]),
    lines: Math.max(...patterns.map((pattern) => pattern[band]?.[3] ?? 0)),
  }));
  const pointer = { x: 0, y: 0 };
  const lean = { x: 0, y: 0 };

  let active = initial;
  let paused = false;
  let visible = false;
  let phase = 0;
  let frame = 0;
  let last = 0;

  const isMorphing = () => weights.some((weight, index) => weight !== (index === active ? 1 : 0));

  function draw() {
    if (!gl || !canvas.clientWidth) return;
    const [red = 0, green = 0, blue = 0] =
      getComputedStyle(canvas)
        .color.match(/[\d.]+/g)
        ?.map(Number) ?? [];
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);
    gl.uniform3f(locations.color, red / 255, green / 255, blue / 255);
    gl.uniform1f(locations.extent, extent);
    gl.uniform1f(locations.halfWidth, (lineWidth * extent) / canvas.clientWidth);
    gl.uniform1fv(locations.weights, weights);
    bands.forEach(({ shapes, lines }, index) => {
      const depth = (1 - index / bands.length) * PARALLAX;
      gl.uniform4fv(locations.shapes, shapes);
      gl.uniform1f(locations.phase, index % 2 ? -phase : phase);
      gl.uniform2f(locations.offset, lean.x * depth, -lean.y * depth);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (STEPS + 1) * 2, lines);
    });
  }

  function tick(now: number) {
    frame = 0;
    const seconds = Math.min(now - last, 100) / 1000;
    last = now;
    const still = paused || reduceMotion.matches;

    weights.forEach((weight, index) => {
      const target = index === active ? 1 : 0;
      const next = weight + (target - weight) * (1 - Math.exp(-seconds * MORPH_RATE));
      weights[index] = reduceMotion.matches || Math.abs(target - next) < 0.002 ? target : next;
    });
    if (!still) {
      phase += seconds * DRIFT;
      const ease = 1 - Math.exp(-seconds * 3);
      lean.x += (pointer.x - lean.x) * ease;
      lean.y += (pointer.y - lean.y) * ease;
    }
    draw();
    if (!still || isMorphing()) schedule();
  }

  function schedule() {
    if (!frame && visible) frame = requestAnimationFrame(tick);
  }

  const resize = new ResizeObserver(() => {
    const size = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));
    if (!size || size === canvas.width) return;
    canvas.width = size;
    canvas.height = size;
    draw();
  });
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    last = performance.now();
    schedule();
  });
  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  };

  resize.observe(canvas);
  seen.observe(canvas);
  reduceMotion.addEventListener("change", schedule);
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  return {
    setActive: (index) => {
      active = index;
      schedule();
    },
    setPaused: (value) => {
      paused = value;
      schedule();
    },
    destroy: () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      reduceMotion.removeEventListener("change", schedule);
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteProgram(program);
    },
  };
}

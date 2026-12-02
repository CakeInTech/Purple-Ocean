"use client";
// Aceternity UI dither wave shader, from the "Hero with dither shader" block
// (ui.aceternity.com). An animated domain-warped noise field, ordered-dithered
// against an 8x8 Bayer matrix in a WebGL fragment shader.
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const VERTEX_SHADER = /* glsl */ `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = /* glsl */ `
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform float uPixelSize;
uniform float uScale;
uniform float uContrast;
uniform vec3 uBaseColor;
uniform vec3 uDotColor;
uniform vec2 uFalloff;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float total = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    total += amplitude * valueNoise(p);
    p *= 2.02;
    amplitude *= 0.5;
  }
  return total;
}

// Recursive Bayer construction: each level quadruples the number of
// threshold steps, giving an 8x8 ordered dither matrix in [0, 1).
float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x * 0.5 + a.y * a.y * 0.75);
}
#define bayer4(a) (bayer2(0.5 * (a)) * 0.25 + bayer2(a))
#define bayer8(a) (bayer4(0.5 * (a)) * 0.25 + bayer2(a))

void main() {
  // Quantise to the dither grid so both the noise lookup and the threshold
  // share one cell -- that is what produces crisp square dots.
  vec2 cell = floor(gl_FragCoord.xy / uPixelSize);
  vec2 p = (cell * uPixelSize) / uResolution.y;

  vec2 q = p * uScale;
  vec2 warp = vec2(
    fbm(q + vec2(0.0, uTime)),
    fbm(q + vec2(5.2, 1.3) - uTime * 0.72)
  );
  float field = fbm(q + 1.6 * warp + vec2(uTime * 0.35, uTime * -0.21));

  float amount = smoothstep(uFalloff.x, uFalloff.y, field) * uContrast;
  // The Figma reference keeps the top of the panel busier than the bottom.
  amount *= mix(0.45, 1.15, gl_FragCoord.y / uResolution.y);

  float lit = step(bayer8(cell), amount);
  gl_FragColor = vec4(mix(uBaseColor, uDotColor, lit), 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function toRgb(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  const full =
    value.length === 3
      ? value
          .split("")
          .map((c) => c + c)
          .join("")
      : value;
  return [
    parseInt(full.slice(0, 2), 16) / 255,
    parseInt(full.slice(2, 4), 16) / 255,
    parseInt(full.slice(4, 6), 16) / 255,
  ];
}

interface DitherWaveShaderProps {
  /** Solid colour behind the dots. */
  baseColor?: string;
  /** Colour of a lit dither cell. */
  dotColor?: string;
  /** Edge length of one dither cell, in CSS pixels. */
  pixelSize?: number;
  /** Noise frequency -- higher values give smaller blobs. */
  scale?: number;
  /** Multiplier on dot density. */
  contrast?: number;
  /** `smoothstep` edges applied to the noise field before dithering. */
  falloff?: [number, number];
  /** Noise-space units travelled per second. */
  speed?: number;
  className?: string;
}

/**
 * Animated ordered-dither field rendered as a WebGL fragment shader: a
 * domain-warped fBm noise field thresholded against an 8x8 Bayer matrix.
 */
export function DitherWave({
  baseColor = "#0a0a0a",
  dotColor = "#a970ff",
  pixelSize = 3.71,
  scale = 1.9,
  contrast = 1,
  falloff = [0.44, 0.78],
  speed = 0.09,
  className,
}: DitherWaveShaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Read through a ref so changing props never tears down the GL context.
  const settingsRef = useRef({
    baseColor,
    dotColor,
    pixelSize,
    scale,
    contrast,
    falloff,
    speed,
  });
  useEffect(() => {
    settingsRef.current = { baseColor, dotColor, pixelSize, scale, contrast, falloff, speed };
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      canvas.getContext("webgl", {
        antialias: false,
        alpha: false,
        depth: false,
        stencil: false,
      }) ?? null;
    if (!gl) return;

    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) return;

    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const aPosition = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      resolution: gl.getUniformLocation(program, "uResolution"),
      time: gl.getUniformLocation(program, "uTime"),
      pixelSize: gl.getUniformLocation(program, "uPixelSize"),
      scale: gl.getUniformLocation(program, "uScale"),
      contrast: gl.getUniformLocation(program, "uContrast"),
      baseColor: gl.getUniformLocation(program, "uBaseColor"),
      dotColor: gl.getUniformLocation(program, "uDotColor"),
      falloff: gl.getUniformLocation(program, "uFalloff"),
    };

    // Capping DPR keeps the dot grid physically identical on retina panels
    // while avoiding a needlessly large framebuffer.
    const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
    let width = 0;
    let height = 0;

    const render = (elapsed: number) => {
      const s = settingsRef.current;
      gl.viewport(0, 0, width, height);
      gl.uniform2f(uniforms.resolution, width, height);
      gl.uniform1f(uniforms.time, elapsed);
      gl.uniform1f(uniforms.pixelSize, s.pixelSize * dpr);
      gl.uniform1f(uniforms.scale, s.scale);
      gl.uniform1f(uniforms.contrast, s.contrast);
      gl.uniform2f(uniforms.falloff, s.falloff[0], s.falloff[1]);
      gl.uniform3fv(uniforms.baseColor, toRgb(s.baseColor));
      gl.uniform3fv(uniforms.dotColor, toRgb(s.dotColor));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(rect.width * dpr));
      const nextHeight = Math.max(1, Math.round(rect.height * dpr));
      if (nextWidth === width && nextHeight === height) return;
      width = nextWidth;
      height = nextHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let frame = 0;
    let elapsed = 0;
    let previous: number | null = null;

    const loop = (now: number) => {
      // Advance by real delta so a backgrounded tab does not jump on return.
      const delta =
        previous === null ? 0 : Math.min(0.05, (now - previous) / 1000);
      previous = now;
      elapsed += delta * settingsRef.current.speed;
      render(elapsed);
      frame = requestAnimationFrame(loop);
    };

    if (reduceMotion) {
      render(0);
    } else {
      frame = requestAnimationFrame(loop);
    }

    const onVisibility = () => {
      previous = null;
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", onVisibility);
      observer.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn("block h-full w-full", className)}
      style={{ backgroundColor: baseColor }}
    />
  );
}

"use client";

import { useEffect, useRef } from "react";

export interface AsciiCubeOptions {
  /** Character ramp from darkest to brightest. */
  chars?: string;
  /** Half-extent of the cube in world units. */
  cubeSize?: number;
  /** World-unit spacing between points on each face. */
  step?: number;
  /** Perspective divisor. Larger = flatter projection. */
  perspective?: number;
  /** Canvas font size in CSS pixels. */
  fontSize?: number;
  /** Multiplier on projected size. Ignored when `fill` is set. */
  zoom?: number;
  /**
   * Cube edge length as a multiple of the canvas height. 1 fits the cube's
   * height to the frame; 2 shows roughly the top half of it.
   */
  fill?: number;
  /** Frame budget. */
  targetFps?: number;
  /** Radians added per frame on each axis. */
  speed?: { x: number; y: number; z: number };
  /** Filled before every frame. Omit for a transparent canvas. */
  background?: string;
  /** Character color. */
  color?: string;
  /** Cap on per-character alpha from depth. */
  maxAlpha?: number;
  /** Center offset as a fraction of canvas width/height. */
  offsetX?: number;
  offsetY?: number;
  /**
   * Rendered resolution as a multiple of CSS pixels. Raise for oversized
   * crops so the text stays crisp without changing the char count.
   */
  renderScale?: number;
  /** false draws a single static frame. */
  animate?: boolean;
}

const DEFAULTS = {
  chars: " .:-=+*#%@",
  cubeSize: 100,
  step: 22,
  perspective: 400,
  fontSize: 10,
  zoom: 1,
  targetFps: 60,
  speed: { x: 0.001, y: 0.0019, z: 0.0019 },
  maxAlpha: 1,
  offsetX: 0.5,
  offsetY: 0.5,
  renderScale: 1,
  animate: true,
} as const;

type Point3 = [number, number, number];
type Projected = [number, number, number, number];

/**
 * ASCII wireframe cube renderer.
 *
 * The context is always created with `alpha: true` and cleared with
 * `clearRect` so callers can fade the canvas with CSS opacity or a mask
 * image. Pass `background` to opt back into an opaque backdrop.
 */
export function useAsciiCube(options: AsciiCubeOptions = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { animate } = { ...DEFAULTS, ...options };
  const optionsRef = useRef<AsciiCubeOptions>(options);
  optionsRef.current = options;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let baseVertices: Point3[] = [];
    let projected: Projected[] = [];
    let angleX = 0;
    let angleY = 0;
    let angleZ = 0;

    const read = () => ({ ...DEFAULTS, ...optionsRef.current });

    const buildVertices = (o: ReturnType<typeof read>): Point3[] => {
      const { cubeSize, step } = o;
      const vertices: Point3[] = [];
      for (let x = -cubeSize; x <= cubeSize; x += step) {
        for (let y = -cubeSize; y <= cubeSize; y += step) {
          vertices.push([x, y, cubeSize], [x, y, -cubeSize]);
          vertices.push([cubeSize, x, y], [-cubeSize, x, y]);
          vertices.push([x, cubeSize, y], [x, -cubeSize, y]);
        }
      }
      return vertices;
    };

    const setSize = () => {
      const container = canvas.parentElement;
      if (!container) return;

      const o = read();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(container.clientWidth, 1);
      height = Math.max(container.clientHeight, 1);

      canvas.width = Math.round(width * dpr * o.renderScale);
      canvas.height = Math.round(height * dpr * o.renderScale);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      baseVertices = buildVertices(o);
      projected = new Array(baseVertices.length);
    };

    const rotatePoint = (
      x: number,
      y: number,
      z: number,
      ax: number,
      ay: number,
      az: number
    ): Point3 => {
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y1 = y * cosX - z * sinX;
      const z1 = y * sinX + z * cosX;

      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x2 = x * cosY + z1 * sinY;
      const z2 = -x * sinY + z1 * cosY;

      const cosZ = Math.cos(az);
      const sinZ = Math.sin(az);
      const x3 = x2 * cosZ - y1 * sinZ;
      const y3 = x2 * sinZ + y1 * cosZ;

      return [x3, y3, z2];
    };

    const renderFrame = () => {
      const o = read();

      ctx.setTransform(dpr * o.renderScale, 0, 0, dpr * o.renderScale, 0, 0);

      if (o.background) {
        ctx.fillStyle = o.background;
        ctx.fillRect(0, 0, width, height);
      } else {
        ctx.clearRect(0, 0, width, height);
      }

      ctx.font = `bold ${o.fontSize}px Courier New`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const cx = width * o.offsetX;
      const cy = height * o.offsetY;
      const zRange = o.cubeSize * 2;
      const base = height;
      const zoom =
        o.fill !== undefined
          ? (base * o.fill) / (2 * o.cubeSize)
          : o.zoom;

      for (let i = 0; i < baseVertices.length; i++) {
        const [x, y, z] = baseVertices[i];
        const [rx, ry, rz] = rotatePoint(x, y, z, angleX, angleY, angleZ);
        const scale = (o.perspective / (o.perspective + rz)) * zoom;
        projected[i] = [rx * scale + cx, ry * scale + cy, scale, rz];
      }

      projected.sort((a, b) => a[3] - b[3]);

      const charsLen = o.chars.length;
      ctx.fillStyle = o.color ?? "rgba(255, 255, 255, 1)";

      for (let i = 0; i < projected.length; i++) {
        const [x, y, scale, z] = projected[i];
        const brightness = Math.floor(((z + zRange) / (zRange * 2)) * charsLen);
        const charIndex = Math.max(0, Math.min(charsLen - 1, brightness));
        const alpha = Math.min(scale * 0.9, o.maxAlpha);
        if (alpha <= 0.01) continue;
        ctx.globalAlpha = alpha;
        ctx.fillText(o.chars[charIndex], x, y);
      }

      ctx.globalAlpha = 1;

      angleX += o.speed.x;
      angleY += o.speed.y;
      angleZ += o.speed.z;
    };

    setSize();

    let animationId = 0;
    let lastTime = performance.now();

    if (!animate) {
      renderFrame();
    } else {
      const frameLoop = (currentTime: number) => {
        const o = read();
        const frameTime = 1000 / Math.max(1, o.targetFps);
        const delta = currentTime - lastTime;

        if (delta >= frameTime) {
          lastTime = currentTime - (delta % frameTime);
          renderFrame();
        }

        animationId = requestAnimationFrame(frameLoop);
      };

      animationId = requestAnimationFrame(frameLoop);

      const handleVisibility = () => {
        if (document.hidden) {
          cancelAnimationFrame(animationId);
        } else {
          lastTime = performance.now();
          animationId = requestAnimationFrame(frameLoop);
        }
      };

      document.addEventListener("visibilitychange", handleVisibility);

      const handleResize = () => setSize();
      window.addEventListener("resize", handleResize);

      return () => {
        cancelAnimationFrame(animationId);
        document.removeEventListener("visibilitychange", handleVisibility);
        window.removeEventListener("resize", handleResize);
      };
    }

    return undefined;
  }, [animate]);

  return canvasRef;
}
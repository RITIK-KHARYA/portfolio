"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

export function CubeContainer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const setSize = () => {
      const container = canvas.parentElement;
      if (!container) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = container.clientWidth;
      const height = container.clientHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };
    setSize();

    const chars = " .:-=+*#%@";
    const cubeSize = 100;
    const step = 22;

    let angleX = 0;
    let angleY = 0;
    let angleZ = 0;

    const baseVertices: [number, number, number][] = [];
    for (let x = -cubeSize; x <= cubeSize; x += step) {
      for (let y = -cubeSize; y <= cubeSize; y += step) {
        baseVertices.push([x, y, cubeSize], [x, y, -cubeSize]);
        baseVertices.push([cubeSize, x, y], [-cubeSize, x, y]);
        baseVertices.push([x, cubeSize, y], [x, -cubeSize, y]);
      }
    }

    const rotatePoint = (
      x: number,
      y: number,
      z: number,
      ax: number,
      ay: number,
      az: number
    ): [number, number, number] => {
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

    const project = (
      x: number,
      y: number,
      z: number
    ): [number, number, number, number] => {
      const container = canvas.parentElement;
      if (!container) return [0, 0, 0, 0];

      const width = container.clientWidth;
      const height = container.clientHeight;
      const scale = 400 / (400 + z);
      return [x * scale + width / 2, y * scale + height / 2, scale, z];
    };

    const projected: [number, number, number, number][] = new Array(
      baseVertices.length
    );

    ctx.font = "bold 10px Courier New";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    let lastTime = performance.now();
    const targetFps = 60;
    const frameTime = 1000 / targetFps;

    function drawCube(currentTime: number) {
      const deltaTime = currentTime - lastTime;
      if (deltaTime < frameTime) {
        requestAnimationFrame(drawCube);
        return;
      }
      lastTime = currentTime - (deltaTime % frameTime);

      const container = canvas?.parentElement;
      if (!container) return;

      const width = container.clientWidth;
      const height = container.clientHeight;

      const isDark =
        theme === "dark" || document.documentElement.classList.contains("dark");
      const bgColor = isDark ? "#0a0a0a" : "#ffffff";
      const textColor = isDark ? "rgba(255, 255, 255, " : "rgba(0, 0, 0, ";

      if (ctx) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, width, height);
      }
      ctx?.fillRect(0, 0, width, height);

      for (let i = 0; i < baseVertices.length; i++) {
        const [x, y, z] = baseVertices[i];
        const [rx, ry, rz] = rotatePoint(x, y, z, angleX, angleY, angleZ);
        projected[i] = project(rx, ry, rz);
      }

      projected.sort((a, b) => a[3] - b[3]);

      const charsLen = chars.length;

      for (let i = 0; i < projected.length; i++) {
        const [x, y, scale, z] = projected[i];

        const brightness = Math.floor(((z + 200) / 400) * charsLen);
        const charIndex = Math.max(0, Math.min(charsLen - 1, brightness));
        const alpha = Math.min(scale * 0.9, 1);

        const isDark =
          theme === "dark" ||
          document.documentElement.classList.contains("dark");
        const textColor = isDark ? "rgba(255, 255, 255, " : "rgba(0, 0, 0, ";
        if (ctx) {
          ctx.fillStyle = textColor + alpha + ")";
        }
        if (ctx) {
          ctx.fillText(chars[charIndex], x, y);
        }
      }

      angleX += 0.001; // was 0.01
      angleY += 0.0019; // was 0.015
      angleZ += 0.0019; // was 0.006
    }

    let animationId: number;
    function animate(time: number) {
      drawCube(time);
      animationId = requestAnimationFrame(animate);
    }

    animationId = requestAnimationFrame(animate);

    const handleResize = () => {
      setSize();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, [theme]);

  return (
    <div className="w-full lg:h-[400px] pt-10 dark:bg-neutral-950 rounded-lg overflow-hidden relative transition-colors">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}

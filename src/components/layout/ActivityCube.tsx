"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { useTheme } from "next-themes";
import { GitHubData } from "@/shared/types";
import { Activity } from "react-activity-calendar";

interface ActivityCubeProps {
  data: GitHubData;
  total: number;
}

export function ActivityCube({ data, total }: ActivityCubeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const [hoveredVertex, setHoveredVertex] = useState<{
    x: number;
    y: number;
    count: number;
    date: string;
  } | null>(null);
  const hoveredVertexRef = useRef(hoveredVertex);
  hoveredVertexRef.current = hoveredVertex;

  // Create a map of date -> contribution count for quick lookup
  const contributionMap = useMemo(() => {
    const map = new Map<string, number>();
    data.contributions.forEach((activity: Activity) => {
      map.set(activity.date, activity.count);
    });
    return map;
  }, [data.contributions]);

  // Generate dates for the last 365 days
  const dateRange = useMemo(() => {
    const dates: string[] = [];
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      dates.push(date.toISOString().split("T")[0]);
    }
    return dates.reverse(); // Oldest to newest
  }, []);

  // Get contribution count for a specific date

  // Calculate color based on contribution count
  const getColorForCount = (count: number, isDark: boolean): string => {
    if (count === 0) {
      return isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)";
    } else if (count <= 3) {
      return isDark
        ? `rgba(34, 197, 94, ${0.3 + count * 0.1})`
        : `rgba(34, 197, 94, ${0.4 + count * 0.15})`;
    } else if (count <= 6) {
      return isDark
        ? `rgba(34, 197, 94, ${0.6 + (count - 3) * 0.1})`
        : `rgba(34, 197, 94, ${0.7 + (count - 3) * 0.1})`;
    } else {
      return isDark ? "rgba(34, 197, 94, 0.9)" : "rgba(34, 197, 94, 1)";
    }
  };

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
    const step = 12;

    let angleX = 0;
    let angleY = 0;
    let angleZ = 0;

    // Generate base vertices
    const baseVertices: Array<{
      x: number;
      y: number;
      z: number;
      dateIndex: number;
    }> = [];

    let dateIndex = 0;
    for (let x = -cubeSize; x <= cubeSize; x += step) {
      for (let y = -cubeSize; y <= cubeSize; y += step) {
        baseVertices.push(
          { x, y, z: cubeSize, dateIndex: dateIndex++ % dateRange.length },
          { x, y, z: -cubeSize, dateIndex: dateIndex++ % dateRange.length }
        );
        baseVertices.push(
          { x: cubeSize, y: x, z: y, dateIndex: dateIndex++ % dateRange.length },
          { x: -cubeSize, y: x, z: y, dateIndex: dateIndex++ % dateRange.length }
        );
        baseVertices.push(
          { x, y: cubeSize, z: y, dateIndex: dateIndex++ % dateRange.length },
          { x, y: -cubeSize, z: y, dateIndex: dateIndex++ % dateRange.length }
        );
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

    type ProjectedVertex = {
      x: number;
      y: number;
      scale: number;
      z: number;
      count: number;
      date: string;
      originalX: number;
      originalY: number;
    };

    const projected: ProjectedVertex[] = [];

    ctx.font = "bold 10px Courier New";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const getContributionCount = (date: string): number => {
      return contributionMap.get(date) || 0;
    };

    let lastTime = performance.now();
    const targetFps = 60;
    const frameTime = 1000 / targetFps;

    // Mouse tracking for hover
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", () => {
      setHoveredVertex(null);
    });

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
      const bgColor = isDark ? "#000000" : "#ffffff";

      if (ctx) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, width, height);
      }

      // Project all vertices
      projected.length = 0;
      for (let i = 0; i < baseVertices.length; i++) {
        const vertex = baseVertices[i];
        const [rx, ry, rz] = rotatePoint(
          vertex.x,
          vertex.y,
          vertex.z,
          angleX,
          angleY,
          angleZ
        );
        const [px, py, scale, z] = project(rx, ry, rz);

        const date = dateRange[vertex.dateIndex];
        const count = getContributionCount(date);

        projected.push({
          x: px,
          y: py,
          scale,
          z,
          count,
          date,
          originalX: vertex.x,
          originalY: vertex.y,
        });
      }

      // Sort by depth (back to front)
      projected.sort((a, b) => a.z - b.z);

      const charsLen = chars.length;
      let currentHovered: typeof hoveredVertex = null;
      let minDistance = Infinity;

      // Draw vertices
      for (let i = 0; i < projected.length; i++) {
        const vertex = projected[i];
        const { x, y, scale, z, count, date } = vertex;

        // Check if mouse is hovering over this vertex (find closest)
        const distance = Math.sqrt(
          Math.pow(mouseX - x, 2) + Math.pow(mouseY - y, 2)
        );
        if (distance < 12 && distance < minDistance) {
          minDistance = distance;
          currentHovered = { x, y, count, date };
        }

        // Calculate character based on depth and contribution
        const depthBrightness = Math.floor(((z + 200) / 400) * charsLen);
        const contributionBoost = Math.min(count * 2, charsLen - 1);
        const charIndex = Math.max(
          0,
          Math.min(charsLen - 1, depthBrightness + contributionBoost)
        );

        const alpha = Math.min(scale * 0.9, 1);
        const color = getColorForCount(count, isDark);

        if (ctx) {
          // Extract RGB values and apply alpha
          const rgbaMatch = color.match(/rgba?\(([^)]+)\)/);
          if (rgbaMatch) {
            const values = rgbaMatch[1].split(",").map((v) => v.trim());
            if (values.length >= 3) {
              ctx.fillStyle = `rgba(${values[0]}, ${values[1]}, ${values[2]}, ${alpha})`;
            } else {
              ctx.fillStyle = color;
            }
          } else {
            ctx.fillStyle = color;
          }
          ctx.fillText(chars[charIndex], x, y);
        }
      }

      // Update hover state (only if changed)
      if (
        !currentHovered &&
        hoveredVertexRef.current !== null
      ) {
        setHoveredVertex(null);
      } else if (
        currentHovered &&
        (!hoveredVertexRef.current ||
          hoveredVertexRef.current.x !== currentHovered.x ||
          hoveredVertexRef.current.y !== currentHovered.y ||
          hoveredVertexRef.current.count !== currentHovered.count)
      ) {
        setHoveredVertex(currentHovered);
      }

      angleX += 0.01;
      angleY += 0.015;
      angleZ += 0.006;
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
      canvas.removeEventListener("mousemove", handleMouseMove);
    };
  }, [theme, contributionMap, dateRange]);

  const isDark =
    theme === "dark" || (typeof document !== "undefined" && document.documentElement.classList.contains("dark"));

  return (
    <div className="w-full lg:h-[400px] dark:bg-black bg-white rounded-lg overflow-hidden relative transition-colors">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      {hoveredVertex && (
        <div
          className="absolute pointer-events-none z-10 px-3 py-2 rounded-md text-xs font-mono backdrop-blur-sm"
          style={{
            left: `${hoveredVertex.x}px`,
            top: `${hoveredVertex.y - 30}px`,
            backgroundColor: isDark
              ? "rgba(0, 0, 0, 0.8)"
              : "rgba(255, 255, 255, 0.9)",
            color: isDark ? "#fff" : "#000",
            transform: "translateX(-50%)",
          }}
        >
          <div className="font-semibold">
            {hoveredVertex.count} {hoveredVertex.count === 1 ? "contribution" : "contributions"}
          </div>
          <div className="text-[10px] opacity-70">{hoveredVertex.date}</div>
        </div>
      )}
      <div
        className="absolute bottom-4 left-4 px-3 py-2 rounded-md text-xs font-mono backdrop-blur-sm"
        style={{
          backgroundColor: isDark
            ? "rgba(0, 0, 0, 0.6)"
            : "rgba(255, 255, 255, 0.8)",
          color: isDark ? "#fff" : "#000",
        }}
      >
        {total} contributions in {new Date().getFullYear()}
      </div>
    </div>
  );
}


"use client";

import { useEffect, useRef } from "react";

interface Point {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
}

export function WavesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Check for reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    // Grid settings
    const xGap = 18;
    const yGap = 40;
    const pointsX = Math.ceil(width / xGap) + 1;
    const pointsY = Math.ceil(height / yGap) + 1;

    const points: Point[] = [];

    const buildGrid = () => {
      points.length = 0;
      for (let iy = 0; iy <= pointsY; iy++) {
        for (let ix = 0; ix <= pointsX; ix++) {
          const ox = ix * xGap;
          const oy = iy * yGap;
          points.push({ x: ox, y: oy, originX: ox, originY: oy, vx: 0, vy: 0 });
        }
      }
    };

    buildGrid();

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    canvas.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousemove", onMouseMove);

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      buildGrid();
    };
    window.addEventListener("resize", handleResize);

    const draw = () => {
      timeRef.current += 0.012;
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;

      // Update point positions
      for (const p of points) {
        // Wave motion
        const waveX = Math.sin(p.originX * 0.02 + timeRef.current * 0.8) * 20;
        const waveY = Math.cos(p.originY * 0.015 + timeRef.current * 0.5) * 12;

        // Cursor interaction
        const dx = mouse.x - p.originX;
        const dy = mouse.y - p.originY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 120;
        let cursorPushX = 0;
        let cursorPushY = 0;
        if (dist < maxDist) {
          const force = (1 - dist / maxDist) * 30;
          cursorPushX = -(dx / dist) * force;
          cursorPushY = -(dy / dist) * force;
        }

        p.x = p.originX + waveX + cursorPushX;
        p.y = p.originY + waveY + cursorPushY;
      }

      // Draw wave lines
      ctx.strokeStyle = "rgba(37, 99, 235, 0.07)";
      ctx.lineWidth = 1;

      // Horizontal wave lines
      for (let iy = 0; iy <= pointsY; iy++) {
        ctx.beginPath();
        for (let ix = 0; ix <= pointsX - 1; ix++) {
          const p1 = points[iy * (pointsX + 1) + ix];
          const p2 = points[iy * (pointsX + 1) + ix + 1];
          if (!p1 || !p2) continue;

          if (ix === 0) {
            ctx.moveTo(p1.x, p1.y);
          }

          // Bezier curve between points
          const cpX = (p1.x + p2.x) / 2;
          const cpY = (p1.y + p2.y) / 2;
          ctx.quadraticCurveTo(p1.x, p1.y, cpX, cpY);
        }
        ctx.stroke();
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      canvas.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ display: "block" }}
    />
  );
}

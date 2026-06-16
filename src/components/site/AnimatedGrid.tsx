import { useEffect, useRef } from "react";

/**
 * Lightweight canvas-based flickering grid — futuristic backdrop.
 * Cheap on CPU, respects reduced motion, fades by mouse spotlight.
 */
export function AnimatedGrid({
  cell = 28,
  color = "34, 211, 238", // accent rgb
  className = "",
}: {
  cell?: number;
  color?: string;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let w = 0,
      h = 0,
      cols = 0,
      rows = 0;
    let cells: number[] = []; // flicker phase per cell

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / cell) + 1;
      rows = Math.ceil(h / cell) + 1;
      cells = new Array(cols * rows).fill(0).map(() => Math.random() * Math.PI * 2);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current.x = e.clientX - rect.left;
      mouse.current.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.current.x = -9999;
      mouse.current.y = -9999;
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const speed = reduce ? 0 : t * 0.0015;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const px = x * cell;
          const py = y * cell;
          const dx = px - mouse.current.x;
          const dy = py - mouse.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const proximity = Math.max(0, 1 - dist / 180);
          const flicker = (Math.sin(speed + cells[i]) + 1) * 0.5;
          const alpha = 0.04 + flicker * 0.06 + proximity * 0.55;
          ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
          ctx.fillRect(px, py, 1.5, 1.5);
        }
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [cell, color]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 size-full ${className}`}
    />
  );
}

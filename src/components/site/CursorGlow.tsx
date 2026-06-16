import { useEffect } from "react";

export function CursorGlow() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const el = document.createElement("div");
    el.className = "cursor-glow";
    document.body.appendChild(el);

    let raf = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;

    let opacity = 0;
    let targetOpacity = 0;
    let lastMoveTime = Date.now();

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      targetOpacity = 1.0;
      lastMoveTime = Date.now();
    };

    const onMouseLeave = () => {
      targetOpacity = 0;
    };

    const tick = () => {
      // Smooth lerping for cursor position
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;

      // Auto fade to a subtle intensity when cursor stays idle for > 2 seconds
      if (Date.now() - lastMoveTime > 2000) {
        targetOpacity = 0.25;
      }

      // Lerp opacity smoothly
      opacity += (targetOpacity - opacity) * 0.06;

      el.style.setProperty("--mx", cx + "px");
      el.style.setProperty("--my", cy + "px");
      el.style.setProperty("--mo", opacity.toFixed(3));

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      el.remove();
    };
  }, []);

  return null;
}

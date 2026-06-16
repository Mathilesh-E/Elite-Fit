import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Maximize2, Minimize2, MousePointer2, Play, Pause, RotateCcw } from "lucide-react";

/**
 * Immersive 360° panorama viewer — Google Street View style.
 *
 * Uses CSS 3D perspective + rotateY on a cylindrical "drum" of image
 * panels to give genuine spatial depth on drag. The image is split into
 * virtual segments and the whole container rotates in 3D as you drag left/right.
 * Auto-pans when idle; momentum after release; fullscreen; compass.
 */
export function Panorama360({
  src,
  caption,
  className = "",
}: {
  src: string;
  caption?: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [yaw, setYaw] = useState(0); // degrees, unbounded
  const yawRef = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [loaded, setLoaded] = useState(false);

  const dragRef = useRef({ startX: 0, startYaw: 0, lastX: 0, lastT: 0, velocity: 0 });
  const momentumRef = useRef<number | null>(null);
  const autoRotateRef = useRef<number | null>(null);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep yawRef in sync
  useEffect(() => {
    yawRef.current = yaw;
  }, [yaw]);

  const stopMomentum = () => {
    if (momentumRef.current != null) {
      cancelAnimationFrame(momentumRef.current);
      momentumRef.current = null;
    }
  };

  const stopAutoRotate = () => {
    if (autoRotateRef.current != null) {
      cancelAnimationFrame(autoRotateRef.current);
      autoRotateRef.current = null;
    }
  };

  const startAutoRotate = useCallback(() => {
    stopAutoRotate();
    if (!isAutoRotating) return;

    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      setYaw((y) => y + dt * 0.006); // slow gentle drift ~0.006 deg/ms
      autoRotateRef.current = requestAnimationFrame(tick);
    };
    autoRotateRef.current = requestAnimationFrame(tick);
  }, [isAutoRotating]);

  // Start auto-rotate on mount and when isAutoRotating changes
  useEffect(() => {
    if (!dragging && isAutoRotating) {
      // Small delay before resuming auto-rotate
      const t = setTimeout(startAutoRotate, 1200);
      return () => {
        clearTimeout(t);
        stopAutoRotate();
      };
    } else {
      stopAutoRotate();
    }
  }, [dragging, isAutoRotating, startAutoRotate]);

  // Pointer events
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    stopMomentum();
    stopAutoRotate();
    setDragging(true);

    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);

    dragRef.current = {
      startX: e.clientX,
      startYaw: yawRef.current,
      lastX: e.clientX,
      lastT: performance.now(),
      velocity: 0,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    const w = containerRef.current?.clientWidth || 800;
    // Full drag across screen = 120 degrees of rotation (feels natural)
    const delta = ((e.clientX - dragRef.current.startX) / w) * -120;
    const next = dragRef.current.startYaw + delta;
    setYaw(next);

    const now = performance.now();
    const dt = Math.max(8, now - dragRef.current.lastT);
    const dx = e.clientX - dragRef.current.lastX;
    dragRef.current.velocity = (dx / dt) * -120 / w;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastT = now;
  };

  const startMomentum = () => {
    let v = dragRef.current.velocity; // deg/ms
    const damping = 0.88;

    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      v *= Math.pow(damping, dt / 16);
      if (Math.abs(v) < 0.004) {
        momentumRef.current = null;
        // Resume auto-rotate after pause
        if (isAutoRotating) {
          idleTimerRef.current = setTimeout(startAutoRotate, 1500);
        }
        return;
      }
      setYaw((y) => y + v * dt);
      momentumRef.current = requestAnimationFrame(tick);
    };
    momentumRef.current = requestAnimationFrame(tick);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
    setDragging(false);

    if (Math.abs(dragRef.current.velocity) > 0.005) {
      startMomentum();
    } else if (isAutoRotating) {
      idleTimerRef.current = setTimeout(startAutoRotate, 1500);
    }
  };

  // Keyboard
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!["ArrowLeft", "ArrowRight", " "].includes(e.key)) return;
    e.preventDefault();
    if (e.key === " ") {
      setIsAutoRotating((v) => !v);
      return;
    }
    stopAutoRotate();
    stopMomentum();
    setYaw((y) => y + (e.key === "ArrowLeft" ? -4 : 4));
    if (isAutoRotating) {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(startAutoRotate, 2000);
    }
  };

  const handleReset = () => {
    stopMomentum();
    stopAutoRotate();
    setYaw(0);
    if (isAutoRotating) {
      idleTimerRef.current = setTimeout(startAutoRotate, 1000);
    }
  };

  // Normalize yaw to 0–360 for compass display
  const compassAngle = ((yaw % 360) + 360) % 360;
  const getDirection = () => {
    const d = Math.round(compassAngle / 90) % 4;
    return ["N", "E", "S", "W"][d] || "N";
  };

  // The panoramic illusion: rotate a wide image using CSS 3D.
  // We use a 3D cylinder: translateZ pushes the image away so rotateY gives depth.
  // The image width is set to cover a ~180 deg FOV portion.
  const perspective = 900; // px — controls how "curved" the view feels
  const translateZ = 500; // px — radius of the virtual cylinder

  return (
    <div
      ref={containerRef}
      className={`group relative overflow-hidden border border-border/50 bg-black ${
        fullscreen ? "fixed inset-2 z-[100] rounded-2xl shadow-2xl" : "rounded-xl"
      } ${className}`}
    >
      {/* Loading shimmer */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            className="absolute inset-0 z-20 bg-surface animate-shimmer-bg"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        )}
      </AnimatePresence>

      {/* 3D panorama viewport */}
      <div
        role="application"
        tabIndex={0}
        aria-label="360° panorama. Drag to look around. Arrow keys to rotate. Space to toggle auto-rotate."
        className={`relative h-full w-full select-none outline-none ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        } focus-visible:ring-1 focus-visible:ring-accent/60`}
        style={{ perspective: `${perspective}px`, perspectiveOrigin: "50% 50%" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        {/* Inner drum that rotates */}
        <div
          className="absolute inset-0 h-full w-full"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateY(${-yaw}deg)`,
            transition: dragging ? "none" : "transform 0.05s linear",
          }}
        >
          {/* Primary image — front face of the cylinder */}
          <div
            className="absolute inset-0 h-full w-full"
            style={{
              transform: `translateZ(${translateZ}px)`,
              backfaceVisibility: "hidden",
            }}
          >
            <img
              src={src}
              alt={caption || "360° gym view"}
              draggable={false}
              onLoad={() => setLoaded(true)}
              className="pointer-events-none h-full w-full object-cover"
              style={{ objectPosition: "center center" }}
            />
            {/* vignette for depth */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 pointer-events-none" />
          </div>

          {/* Left continuation — gives seamless wrap illusion */}
          <div
            className="absolute inset-0 h-full w-full"
            style={{
              transform: `rotateY(90deg) translateZ(${translateZ}px)`,
              backfaceVisibility: "hidden",
            }}
          >
            <img
              src={src}
              alt=""
              draggable={false}
              className="pointer-events-none h-full w-full object-cover"
              style={{ objectPosition: "75% center" }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 pointer-events-none" />
          </div>

          {/* Back panel */}
          <div
            className="absolute inset-0 h-full w-full"
            style={{
              transform: `rotateY(180deg) translateZ(${translateZ}px)`,
              backfaceVisibility: "hidden",
            }}
          >
            <img
              src={src}
              alt=""
              draggable={false}
              className="pointer-events-none h-full w-full object-cover"
              style={{ objectPosition: "50% center" }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 pointer-events-none" />
          </div>

          {/* Right continuation */}
          <div
            className="absolute inset-0 h-full w-full"
            style={{
              transform: `rotateY(270deg) translateZ(${translateZ}px)`,
              backfaceVisibility: "hidden",
            }}
          >
            <img
              src={src}
              alt=""
              draggable={false}
              className="pointer-events-none h-full w-full object-cover"
              style={{ objectPosition: "25% center" }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Top control bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-3 md:p-4">
        <div className="flex flex-col gap-1.5">
          <motion.div
            className="flex items-center gap-2 rounded-full border border-accent/40 bg-black/60 px-3 py-1.5 backdrop-blur-md"
            animate={{ borderColor: dragging ? "rgba(34,211,238,0.7)" : "rgba(34,211,238,0.4)" }}
            transition={{ duration: 0.3 }}
          >
            <span className="size-1.5 animate-pulse rounded-full bg-accent" />
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-accent">
              360° Virtual Tour
            </span>
          </motion.div>
          {caption && (
            <div className="ml-1 font-mono text-[9px] uppercase tracking-[0.2em] text-white/60">
              {caption}
            </div>
          )}
        </div>

        <div className="pointer-events-auto flex gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleReset}
            className="grid size-9 place-items-center rounded-full border border-white/10 bg-black/60 text-white/70 backdrop-blur-md transition-all hover:border-accent hover:text-accent hover:bg-accent/10"
            aria-label="Reset view"
            title="Reset to center"
          >
            <RotateCcw className="size-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsAutoRotating((v) => !v)}
            className="grid size-9 place-items-center rounded-full border border-white/10 bg-black/60 text-white/70 backdrop-blur-md transition-all hover:border-accent hover:text-accent hover:bg-accent/10"
            aria-label="Toggle auto-rotate"
          >
            {isAutoRotating ? <Pause className="size-4" /> : <Play className="size-4" />}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setFullscreen((v) => !v)}
            className="grid size-9 place-items-center rounded-full border border-white/10 bg-black/60 text-white/70 backdrop-blur-md transition-all hover:border-accent hover:text-accent hover:bg-accent/10"
            aria-label="Toggle fullscreen"
          >
            {fullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
          </motion.button>
        </div>
      </div>

      {/* Drag hint (disappears after first drag) */}
      <AnimatePresence>
        {!dragging && loaded && (
          <motion.div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <motion.div
              className="flex flex-col items-center gap-2"
              animate={{ x: [0, -14, 14, -10, 10, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 3 }}
            >
              <MousePointer2 className="size-6 text-white/40" />
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-white/40">
                Drag to explore
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom info bar — compass + direction */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 py-5">
        {/* Drag hint (bottom) */}
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 backdrop-blur-md">
          <MousePointer2 className="size-3 text-accent" />
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-white/60">
            Click &amp; drag · Arrow keys
          </span>
        </div>

        {/* Compass */}
        <div className="ml-auto flex items-center gap-4">
          <div className="text-right">
            <motion.p
              className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent"
              key={getDirection()}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {getDirection()}
            </motion.p>
            <p className="font-mono text-[9px] text-white/50">
              {Math.round(compassAngle)}°
            </p>
          </div>

          <div className="relative grid size-14 place-items-center rounded-full border border-accent/30 bg-black/70 backdrop-blur-md">
            {/* Ring decoration */}
            <svg className="absolute size-12 text-accent/15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5">
              <circle cx="12" cy="12" r="11" />
              <path d="M12 2v20M2 12h20" />
            </svg>
            <motion.div
              style={{ rotate: compassAngle }}
              transition={{ type: "spring", stiffness: 80, damping: 20 }}
            >
              <Compass className="relative size-6 text-accent" />
            </motion.div>
            <span className="absolute -top-2 left-1/2 -translate-x-1/2 font-bold text-[8px] text-accent">
              N
            </span>
          </div>
        </div>
      </div>

      {/* Scanline overlay for cinematic depth */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 3px)",
        }}
      />

      {/* Auto-rotate active indicator */}
      <AnimatePresence>
        {isAutoRotating && !dragging && (
          <motion.div
            className="pointer-events-none absolute bottom-14 right-4 flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 backdrop-blur"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <motion.span
              className="size-1.5 rounded-full bg-accent"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="font-mono text-[8px] uppercase tracking-widest text-accent/70">Auto</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#3d8eff", "#e04fb0", "#f47a4d", "#ffc458"];

type Spark = { x: number; y: number; vx: number; vy: number; r: number; c: string; life: number };

// Electric sparks drifting upward; the ones near the pointer get linked by
// short "current" lines. Pauses when off screen and respects reduced motion.
export default function SparkField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: -9999, y: -9999 };
    let sparks: Spark[] = [];
    let raf = 0;
    let visible = true;

    const spawn = (anywhere: boolean): Spark => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(0.2 + Math.random() * 0.6),
      r: 0.6 + Math.random() * 1.6,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
      life: 1,
    });

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, (w * h) / 14000));
      sparks = Array.from({ length: count }, () => spawn(true));
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        const dx = s.x - pointer.x;
        const dy = s.y - pointer.y;
        const d = Math.hypot(dx, dy);
        if (d < 140) {
          // gently repelled by the pointer
          s.x += (dx / d) * 0.8;
          s.y += (dy / d) * 0.8;
        }
        if (s.y < -10) Object.assign(s, spawn(false));

        ctx.beginPath();
        ctx.fillStyle = s.c;
        ctx.shadowColor = s.c;
        ctx.shadowBlur = 8;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.shadowBlur = 0;
      for (let i = 0; i < sparks.length; i++) {
        const a = sparks[i];
        if (Math.hypot(a.x - pointer.x, a.y - pointer.y) > 180) continue;
        for (let j = i + 1; j < sparks.length; j++) {
          const b = sparks[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 90) {
            ctx.strokeStyle = `rgba(124,184,255,${(1 - d / 90) * 0.5})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      if (visible) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });

    resize();
    io.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none ${className}`} />;
}

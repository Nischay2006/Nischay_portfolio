"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

interface TrailPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
  color: string;
  shape: "circle" | "diamond" | "plus";
}

interface ClickRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
  width: number;
}

export function InteractiveCursorCanvas() {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 320, damping: 24, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 24, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    setEnabled(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const trail: TrailPoint[] = [];
    const ripples: ClickRipple[] = [];
    const colors = ["#7DD3FC", "#38BDF8", "#BAE6FD", "#E0F2FE"];
    const shapes: TrailPoint["shape"][] = ["circle", "diamond", "plus"];
    let lastSpawn = 0;
    let glowPos = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      glowPos = { x: e.clientX, y: e.clientY, active: true };
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const labelHost = target.closest("[data-cursor]") as HTMLElement | null;
        const interactiveHost = target.closest(
          "a, button, input, textarea, [role='button']"
        );
        setCursorLabel(labelHost?.getAttribute("data-cursor") ?? null);
        setIsInteractive(Boolean(labelHost || interactiveHost));
      }

      const now = performance.now();
      if (now - lastSpawn > 18) {
        lastSpawn = now;
        trail.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.9,
          vy: (Math.random() - 0.5) * 0.9,
          life: 0.9,
          size: Math.random() * 2.8 + 1.6,
          color: colors[Math.floor(now) % colors.length],
          shape: shapes[Math.floor(now) % 2],
        });
      }
    };

    const handleDown = (e: MouseEvent) => {
      // Multi-ring shockwave ripples + radial texture burst on click
      ripples.push(
        {
          x: e.clientX,
          y: e.clientY,
          radius: 8,
          maxRadius: 140,
          alpha: 0.95,
          color: "125, 211, 252",
          width: 2.4,
        },
        {
          x: e.clientX,
          y: e.clientY,
          radius: 4,
          maxRadius: 95,
          alpha: 0.85,
          color: "56, 189, 248",
          width: 2,
        },
        {
          x: e.clientX,
          y: e.clientY,
          radius: 2,
          maxRadius: 55,
          alpha: 0.9,
          color: "224, 242, 254",
          width: 1.5,
        }
      );

      for (let i = 0; i < 18; i++) {
        const angle = (Math.PI * 2 * i) / 18 + Math.random() * 0.18;
        const speed = Math.random() * 4 + 1.8;
        trail.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          size: Math.random() * 5.5 + 3,
          color: colors[i % colors.length],
          shape: shapes[i % shapes.length],
        });
      }
    };

    const handleLeave = () => {
      setVisible(false);
      glowPos.active = false;
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mousedown", handleDown, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Soft ambient prism aura following pointer
      if (glowPos.active) {
        const grad = ctx.createRadialGradient(
          glowPos.x,
          glowPos.y,
          0,
          glowPos.x,
          glowPos.y,
          140
        );
        grad.addColorStop(0, "rgba(125, 211, 252, 0.14)");
        grad.addColorStop(0.5, "rgba(56, 189, 248, 0.06)");
        grad.addColorStop(1, "rgba(3, 4, 6, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(glowPos.x, glowPos.y, 140, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw texture particles & connecting mesh threads
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.life -= 0.022;

        if (p.life <= 0) {
          trail.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.life * 0.85;
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.3;

        if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === "diamond") {
          const r = p.size * p.life * 1.2;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.life * 2.5);
          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.lineTo(r, 0);
          ctx.lineTo(0, r);
          ctx.lineTo(-r, 0);
          ctx.closePath();
          ctx.stroke();
        } else {
          const r = p.size * p.life * 1.1;
          ctx.translate(p.x, p.y);
          ctx.beginPath();
          ctx.moveTo(-r, 0);
          ctx.lineTo(r, 0);
          ctx.moveTo(0, -r);
          ctx.lineTo(0, r);
          ctx.stroke();
        }
        ctx.restore();

        if (i > 0) {
          const prev = trail[i - 1];
          const d = Math.hypot(p.x - prev.x, p.y - prev.y);
          if (d < 56) {
            ctx.save();
            ctx.globalAlpha = Math.min(p.life, prev.life) * 0.35;
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(prev.x, prev.y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // Draw expanding shockwave rings
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += (r.maxRadius - r.radius) * 0.11 + 1.6;
        r.alpha *= 0.92;

        if (r.alpha < 0.03 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${r.color}, ${r.alpha})`;
        ctx.lineWidth = r.width;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, prefersReducedMotion]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[94] h-full w-full"
      />
      {visible && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[96]">
          <motion.div
            style={{ x: ringX, y: ringY }}
            animate={{
              width: cursorLabel ? 84 : isInteractive ? 44 : 28,
              height: cursorLabel ? 84 : isInteractive ? 44 : 28,
              borderColor: cursorLabel
                ? "#7DD3FC"
                : isInteractive
                  ? "#38BDF8"
                  : "rgba(148, 163, 184, 0.55)",
              backgroundColor: cursorLabel
                ? "rgba(3, 4, 6, 0.9)"
                : isInteractive
                  ? "rgba(56, 189, 248, 0.14)"
                  : "transparent",
            }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            className="fixed left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 backdrop-blur-sm"
          >
            {cursorLabel ? (
              <span className="text-[10px] font-bold tracking-wider text-sky-300 uppercase">
                {cursorLabel}
              </span>
            ) : null}
          </motion.div>

          {!cursorLabel && (
            <motion.div
              style={{ x: mouseX, y: mouseY }}
              className="fixed left-0 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300 shadow-[0_0_14px_rgba(125,211,252,0.9)]"
            />
          )}
        </div>
      )}
    </>
  );
}

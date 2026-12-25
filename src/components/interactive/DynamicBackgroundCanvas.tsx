"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useProfilePortal } from "@/components/providers/ProfilePortalProvider";

interface StarNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
}

interface AmbientShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  color: string;
}

interface OrbitalTarget {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  rotation: number;
  vr: number;
  hue: string;
}

interface PlayerBolt {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
  color: string;
}

interface ShockRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export function DynamicBackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { isOpen } = useProfilePortal();
  const isOpenRef = useRef(isOpen);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let time = 0;
    let nextAmbientMeteor = 60;

    const pointer = {
      x: 0.5,
      y: 0.4,
      px: -9999,
      py: -9999,
      prevPx: -9999,
      prevPy: -9999,
      dirX: 1,
      dirY: -0.45,
      active: false,
    };

    const stars: StarNode[] = [];
    const meteors: AmbientShootingStar[] = [];
    const targets: OrbitalTarget[] = [];
    const bolts: PlayerBolt[] = [];
    const sparks: Spark[] = [];
    const rings: ShockRing[] = [];

    const targetColors = ["#7DD3FC", "#38BDF8", "#BAE6FD", "#67E8F9"];

    const spawnTarget = (w: number, h: number): OrbitalTarget => {
      const margin = 64;
      return {
        x: margin + Math.random() * Math.max(120, w - margin * 2),
        y: margin + Math.random() * Math.max(120, h - margin * 2),
        vx: (Math.random() - 0.5) * 0.85,
        vy: (Math.random() - 0.5) * 0.85,
        radius: Math.random() * 5 + 11,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.025,
        hue: targetColors[Math.floor(Math.random() * targetColors.length)],
      };
    };

    const spawnMeteor = (w: number, h: number): AmbientShootingStar => {
      const fromTop = Math.random() > 0.35;
      const startX = fromTop ? Math.random() * w * 0.9 : w + 30;
      const startY = fromTop ? -20 : Math.random() * h * 0.55;
      const speed = Math.random() * 5 + 8;
      const angle = Math.PI * (0.68 + Math.random() * 0.14);
      return {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: Math.random() * 65 + 60,
        life: 1,
        color: Math.random() > 0.4 ? "#7DD3FC" : "#38BDF8",
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars.length = 0;
      const starCount = width < 768 ? 42 : 85;
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.32,
          vy: (Math.random() - 0.5) * 0.32,
          radius: Math.random() * 1.5 + 0.6,
          alpha: Math.random() * 0.55 + 0.2,
          phase: Math.random() * Math.PI * 2,
        });
      }

      if (targets.length === 0) {
        const targetCount = width < 768 ? 6 : 10;
        for (let i = 0; i < targetCount; i++) {
          targets.push(spawnTarget(width, height));
        }
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      pointer.prevPx = pointer.px;
      pointer.prevPy = pointer.py;
      pointer.px = e.clientX;
      pointer.py = e.clientY;
      pointer.x = e.clientX / Math.max(width, 1);
      pointer.y = e.clientY / Math.max(height, 1);
      pointer.active = true;

      const dx = pointer.px - pointer.prevPx;
      const dy = pointer.py - pointer.prevPy;
      const len = Math.hypot(dx, dy);
      if (len > 2 && pointer.prevPx > -999) {
        pointer.dirX = dx / len;
        pointer.dirY = dy / len;
      }
    };

    const fireBoltAt = (originX: number, originY: number) => {
      // Lock aim softly toward nearest star target if close to cursor trajectory, else cursor velocity direction
      let vx = pointer.dirX;
      let vy = pointer.dirY;
      let bestDist = 420;
      for (const t of targets) {
        const d = Math.hypot(t.x - originX, t.y - originY);
        if (d < bestDist) {
          bestDist = d;
          vx = (t.x - originX) / Math.max(d, 1);
          vy = (t.y - originY) / Math.max(d, 1);
        }
      }

      const speed = 13.5;
      bolts.push({
        x: originX,
        y: originY,
        vx: vx * speed,
        vy: vy * speed,
        life: 1,
        color: Math.random() > 0.45 ? "#7DD3FC" : "#BAE6FD",
      });
    };

    const onMouseDown = (e: MouseEvent) => {
      if (prefersReducedMotion || !isOpenRef.current) {
        return;
      }
      const el = e.target as HTMLElement | null;
      if (el?.closest("input, textarea, [role='dialog']")) return;
      fireBoltAt(e.clientX, e.clientY);
    };

    const onLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    const drawStarShape = (
      cx: number,
      cy: number,
      outerR: number,
      innerR: number,
      points: number,
      rot: number
    ) => {
      ctx.beginPath();
      for (let i = 0; i < points * 2; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = rot + (i * Math.PI) / points;
        const sx = cx + Math.cos(a) * r;
        const sy = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
    };

    const render = () => {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      // 1. Dynamic light-blue atmospheric nebulas on pure black
      const gx1 = width * (0.24 + (pointer.x - 0.5) * 0.08 + Math.sin(time * 0.6) * 0.03);
      const gy1 = height * (0.22 + (pointer.y - 0.5) * 0.07 + Math.cos(time * 0.5) * 0.03);
      const g1 = ctx.createRadialGradient(gx1, gy1, 0, gx1, gy1, Math.max(width, height) * 0.55);
      g1.addColorStop(0, "rgba(56, 189, 248, 0.14)");
      g1.addColorStop(0.5, "rgba(125, 211, 252, 0.06)");
      g1.addColorStop(1, "rgba(3, 4, 6, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const gx2 = width * (0.78 - (pointer.x - 0.5) * 0.06);
      const gy2 = height * (0.74 + Math.sin(time * 0.45) * 0.04);
      const g2 = ctx.createRadialGradient(gx2, gy2, 0, gx2, gy2, Math.max(width, height) * 0.52);
      g2.addColorStop(0, "rgba(14, 165, 233, 0.12)");
      g2.addColorStop(0.5, "rgba(186, 230, 253, 0.05)");
      g2.addColorStop(1, "rgba(3, 4, 6, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // 2. Flowing animated silk energy ribbons
      if (!prefersReducedMotion) {
        const waveCount = 3;
        for (let w = 0; w < waveCount; w++) {
          ctx.beginPath();
          const baseY = height * (0.26 + w * 0.24);
          for (let x = 0; x <= width; x += 28) {
            const yOffset =
              Math.sin(x * 0.0045 + time * (0.7 + w * 0.2) + w * 1.4) * 32 +
              Math.cos(x * 0.009 - time * 0.5) * 14;
            const y = baseY + yOffset;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle =
            w === 1
              ? "rgba(125, 211, 252, 0.1)"
              : "rgba(56, 189, 248, 0.08)";
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
      }

      // 3. Moving starfield + interactive constellation links near cursor
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x < 0) s.x = width;
          if (s.x > width) s.x = 0;
          if (s.y < 0) s.y = height;
          if (s.y > height) s.y = 0;
        }

        const twinkle = 0.65 + 0.35 * Math.sin(time * 2.5 + s.phase);
        ctx.fillStyle = `rgba(226, 232, 240, ${(s.alpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();

        if (pointer.active && !prefersReducedMotion) {
          const dist = Math.hypot(s.x - pointer.px, s.y - pointer.py);
          if (dist < 145) {
            ctx.strokeStyle = `rgba(125, 211, 252, ${((1 - dist / 145) * 0.28).toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(pointer.px, pointer.py);
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        // 4. Natural diagonal shooting stars
        nextAmbientMeteor--;
        if (nextAmbientMeteor <= 0) {
          meteors.push(spawnMeteor(width, height));
          nextAmbientMeteor = 75 + Math.floor(Math.random() * 110);
        }

        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.x += m.vx;
          m.y += m.vy;
          m.life -= 0.014;

          if (m.life <= 0 || m.x < -120 || m.y > height + 120) {
            meteors.splice(i, 1);
            continue;
          }

          const mag = Math.hypot(m.vx, m.vy) || 1;
          const tailX = m.x - (m.vx / mag) * m.length;
          const tailY = m.y - (m.vy / mag) * m.length;

          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          grad.addColorStop(0, `rgba(224, 242, 254, ${(m.life * 0.9).toFixed(3)})`);
          grad.addColorStop(0.35, `rgba(56, 189, 248, ${(m.life * 0.55).toFixed(3)})`);
          grad.addColorStop(1, "rgba(3, 4, 6, 0)");

          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 255, 255, ${m.life.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, 2, 0, Math.PI * 2);
          ctx.fill();
        }

        // 5. Interactive Star-Shooter targets & player laser bolts (Stage 3)
        if (isOpenRef.current) {
          for (let i = 0; i < targets.length; i++) {
            const t = targets[i];
            t.x += t.vx;
            t.y += t.vy;
            t.rotation += t.vr;

            if (t.x < 40 || t.x > width - 40) t.vx *= -1;
            if (t.y < 40 || t.y > height - 40) t.vy *= -1;

            ctx.save();
            ctx.strokeStyle = t.hue;
            ctx.globalAlpha = 0.52;
            ctx.lineWidth = 1.3;
            drawStarShape(t.x, t.y, t.radius, t.radius * 0.44, 4, t.rotation);
            ctx.stroke();

            ctx.fillStyle = t.hue;
            ctx.globalAlpha = 0.25;
            ctx.fill();
            ctx.restore();
          }

          for (let i = bolts.length - 1; i >= 0; i--) {
            const b = bolts[i];
            const prevX = b.x;
            const prevY = b.y;
            b.x += b.vx;
            b.y += b.vy;
            b.life -= 0.015;

            if (
              b.life <= 0 ||
              b.x < -40 ||
              b.x > width + 40 ||
              b.y < -40 ||
              b.y > height + 40
            ) {
              bolts.splice(i, 1);
              continue;
            }

            // Luminous streak tail
            const grad = ctx.createLinearGradient(b.x, b.y, prevX - b.vx * 1.4, prevY - b.vy * 1.4);
            grad.addColorStop(0, "#E0F2FE");
            grad.addColorStop(0.5, b.color);
            grad.addColorStop(1, "rgba(3, 4, 6, 0)");

            ctx.strokeStyle = grad;
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(b.x, b.y);
            ctx.lineTo(prevX - b.vx * 1.4, prevY - b.vy * 1.4);
            ctx.stroke();

            // Check star target collision
            let hitIndex = -1;
            for (let j = 0; j < targets.length; j++) {
              const t = targets[j];
              if (Math.hypot(b.x - t.x, b.y - t.y) < t.radius + 14) {
                hitIndex = j;
                break;
              }
            }

            if (hitIndex !== -1) {
              const hit = targets[hitIndex];
              rings.push({
                x: hit.x,
                y: hit.y,
                radius: 6,
                maxRadius: 68,
                alpha: 0.9,
              });
              for (let k = 0; k < 14; k++) {
                const a = (Math.PI * 2 * k) / 14 + Math.random() * 0.25;
                const sp = Math.random() * 3.5 + 1.5;
                sparks.push({
                  x: hit.x,
                  y: hit.y,
                  vx: Math.cos(a) * sp,
                  vy: Math.sin(a) * sp,
                  life: 1,
                  size: Math.random() * 2.5 + 1.5,
                  color: hit.hue,
                });
              }
              targets[hitIndex] = spawnTarget(width, height);
              bolts.splice(i, 1);
            }
          }

          // Impact sparks
          for (let i = sparks.length - 1; i >= 0; i--) {
            const sp = sparks[i];
            sp.x += sp.vx;
            sp.y += sp.vy;
            sp.vx *= 0.95;
            sp.vy *= 0.95;
            sp.life -= 0.03;

            if (sp.life <= 0) {
              sparks.splice(i, 1);
              continue;
            }

            ctx.fillStyle = sp.color;
            ctx.globalAlpha = sp.life;
            ctx.fillRect(sp.x - sp.size / 2, sp.y - sp.size / 2, sp.size, sp.size);
          }
          ctx.globalAlpha = 1;

          // Expanding shockwave rings
          for (let i = rings.length - 1; i >= 0; i--) {
            const r = rings[i];
            r.radius += (r.maxRadius - r.radius) * 0.14 + 1.2;
            r.alpha *= 0.9;
            if (r.alpha < 0.03 || r.radius >= r.maxRadius) {
              rings.splice(i, 1);
              continue;
            }
            ctx.strokeStyle = `rgba(125, 211, 252, ${r.alpha.toFixed(3)})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

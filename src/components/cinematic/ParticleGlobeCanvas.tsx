"use client";

import { useEffect, useRef } from "react";

export type GlobePhase =
  | "entry"
  | "corner_swarm"
  | "cluster_spin"
  | "globe_spin"
  | "morph_to_intro";

interface ParticleGlobeCanvasProps {
  phase: GlobePhase;
  lightweight?: boolean;
}

interface SwarmParticle {
  // Starting position anchored to one of the 4 screen corners [-1..1 normalized]
  cx: number;
  cy: number;
  cz: number;
  delay: number;
  swirlSign: number;
  // Tight clustered core coordinate
  kx: number;
  ky: number;
  kz: number;
  // Geodesic unit sphere coordinate
  gx: number;
  gy: number;
  gz: number;
  // Stage-2 split-screen morph target
  tx: number;
  ty: number;
  tz: number;
  size: number;
  color: string;
  isHub: boolean;
}

interface NetworkArc {
  a: number;
  b: number;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

export function ParticleGlobeCanvas({
  phase,
  lightweight = false,
}: ParticleGlobeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phaseRef = useRef<GlobePhase>(phase);
  const phaseStartRef = useRef<number>(performance.now());

  useEffect(() => {
    phaseRef.current = phase;
    phaseStartRef.current = performance.now();
  }, [phase]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let rotationY = 0.4;
    let clusterSpinAngle = 0;
    const tiltX = 0.28;
    const pointer = { x: 0, y: 0 };

    const isMobile = window.innerWidth < 768 || lightweight;
    const totalCount = isMobile ? 380 : 960;
    const palette = ["#7DD3FC", "#38BDF8", "#BAE6FD", "#0EA5E9", "#E0F2FE"];
    const goldenRatio = (1 + Math.sqrt(5)) / 2;

    const corners: [number, number][] = [
      [-1, -1], // top-left
      [1, -1],  // top-right
      [-1, 1],  // bottom-left
      [1, 1],   // bottom-right
    ];

    const particles: SwarmParticle[] = [];

    for (let i = 0; i < totalCount; i++) {
      // Spawn densely from all 4 screen corners (+ slight edge fan)
      const [signX, signY] = corners[i % 4];
      const spreadAlongX = Math.random() * 0.42;
      const spreadAlongY = Math.random() * 0.42;
      const cx = signX * (0.56 - (i % 7 === 0 ? spreadAlongX : spreadAlongX * 0.55));
      const cy = signY * (0.56 - (i % 5 === 0 ? spreadAlongY : spreadAlongY * 0.55));
      const cz = (Math.random() - 0.5) * 1.4;

      // Dense spinning core cluster point
      const kAngle = Math.random() * Math.PI * 2;
      const kPhi = Math.acos(1 - 2 * Math.random());
      const kR = 0.18 + Math.random() * 0.26;
      const kx = kR * Math.sin(kPhi) * Math.cos(kAngle);
      const ky = kR * Math.cos(kPhi);
      const kz = kR * Math.sin(kPhi) * Math.sin(kAngle);

      // Fibonacci geodesic globe coordinate
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / totalCount);
      const gx = Math.sin(phi) * Math.cos(theta);
      const gy = Math.cos(phi);
      const gz = Math.sin(phi) * Math.sin(theta);

      // Stage 2 morph targets (left portrait frame + right description zone)
      let tx: number;
      let ty: number;
      let tz: number;
      if (i % 2 === 0) {
        const pt = ((i / 2) / (totalCount / 2)) * Math.PI * 2;
        const rScale = 0.86 + ((i % 5) / 5) * 0.22;
        tx = -0.22 + Math.cos(pt) * 0.13 * rScale;
        ty = Math.sin(pt) * 0.26 * rScale;
        tz = (Math.random() - 0.5) * 0.25;
      } else {
        const col = ((i - 1) / 2) % 28;
        const row = Math.floor(((i - 1) / 2) / 28);
        tx = 0.04 + (col / 28) * 0.36;
        ty = -0.18 + (row / 18) * 0.36;
        tz = (Math.random() - 0.5) * 0.22;
      }

      const isHub = i % (isMobile ? 22 : 34) === 0;

      particles.push({
        cx,
        cy,
        cz,
        delay: Math.random() * 0.36,
        swirlSign: i % 2 === 0 ? 1 : -1,
        kx,
        ky,
        kz,
        gx,
        gy,
        gz,
        tx,
        ty,
        tz,
        size: isHub ? 3.0 : Math.random() * 1.4 + 1.25,
        color: palette[i % palette.length],
        isHub,
      });
    }

    const hubIndices = particles
      .map((p, idx) => (p.isHub ? idx : -1))
      .filter((idx) => idx >= 0);

    const arcs: NetworkArc[] = [];
    for (let i = 0; i < hubIndices.length; i++) {
      arcs.push({ a: hubIndices[i], b: hubIndices[(i + 3) % hubIndices.length] });
      if (i % 2 === 0) {
        arcs.push({ a: hubIndices[i], b: hubIndices[(i + 7) % hubIndices.length] });
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: MouseEvent) => {
      pointer.x = (e.clientX / Math.max(width, 1) - 0.5) * 2;
      pointer.y = (e.clientY / Math.max(height, 1) - 0.5) * 2;
    };
    window.addEventListener("mousemove", onPointerMove, { passive: true });

    const rotatePoint = (x: number, y: number, z: number, ry: number, rx: number) => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      return { x: x1, y: y2, z: z2 };
    };

    const project = (x3: number, y3: number, z3: number, baseScale: number) => {
      const focal = baseScale * 3.5;
      const scale = focal / Math.max(45, focal + z3);
      return {
        x: width / 2 + x3 * scale,
        y: height / 2 + y3 * scale,
        scale,
        z: z3,
      };
    };

    const render = (now: number) => {
      const currentPhase = phaseRef.current;
      const elapsed = now - phaseStartRef.current;

      // Solid pure black during entry/swarm/cluster/globe; transparent when morphing into Stage 2 portfolio bg
      if (currentPhase === "morph_to_intro") {
        ctx.clearRect(0, 0, width, height);
      } else {
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, width, height);
      }

      const minDim = Math.min(width, height);
      const globeRadius = Math.min(240, Math.max(125, minDim * 0.28));

      if (currentPhase === "entry") {
        // Subtle corner pixel shimmer waiting on pure black background
        for (let i = 0; i < totalCount; i += 4) {
          const p = particles[i];
          const px = width / 2 + p.cx * width * 0.56;
          const py = height / 2 + p.cy * height * 0.56;
          const pulse = 0.16 + 0.18 * Math.sin(now * 0.0025 + i);
          ctx.globalAlpha = pulse;
          ctx.fillStyle = p.color;
          ctx.fillRect(px, py, 2, 2);
        }
        ctx.globalAlpha = 1;
        rafId = requestAnimationFrame(render);
        return;
      }

      if (currentPhase === "corner_swarm") {
        clusterSpinAngle += 0.026;
      } else if (currentPhase === "cluster_spin") {
        clusterSpinAngle += 0.036;
        rotationY += 0.022;
      } else if (currentPhase === "globe_spin") {
        rotationY += 0.012;
      } else {
        rotationY += 0.005;
      }

      const activeTiltX = tiltX + pointer.y * 0.07;
      const activeRotY = rotationY + pointer.x * 0.1;

      const swarmMasterT =
        currentPhase === "corner_swarm" ? Math.min(1, elapsed / 1350) : 1;

      const expandT =
        currentPhase === "cluster_spin"
          ? easeInOutCubic(Math.min(1, elapsed / 1150))
          : currentPhase === "globe_spin" || currentPhase === "morph_to_intro"
            ? 1
            : 0;

      const morphT =
        currentPhase === "morph_to_intro"
          ? easeInOutQuart(Math.min(1, elapsed / 1000))
          : 0;

      // Latitude / Longitude geodesic globe rings appear cleanly as cluster expands into the rotating globe
      const globeLineAlpha =
        currentPhase === "cluster_spin"
          ? Math.max(0, (expandT - 0.35) / 0.65) * 0.28
          : currentPhase === "globe_spin"
            ? 0.34
            : currentPhase === "morph_to_intro"
              ? Math.max(0, 0.34 * (1 - morphT * 1.5))
              : 0;

      if (globeLineAlpha > 0.01) {
        const ringSegments = 56;
        ctx.lineWidth = 1;

        const latAngles = [-0.95, -0.48, 0, 0.48, 0.95];
        for (const lat of latAngles) {
          const rLat = Math.cos(lat) * globeRadius;
          const yLat = Math.sin(lat) * globeRadius;
          ctx.strokeStyle =
            lat === 0
              ? `rgba(125, 211, 252, ${(globeLineAlpha * 1.5).toFixed(3)})`
              : `rgba(56, 189, 248, ${(globeLineAlpha * 0.85).toFixed(3)})`;
          ctx.beginPath();
          for (let s = 0; s <= ringSegments; s++) {
            const a = (s / ringSegments) * Math.PI * 2;
            const p3 = rotatePoint(
              Math.cos(a) * rLat,
              yLat,
              Math.sin(a) * rLat,
              activeRotY,
              activeTiltX
            );
            const p2 = project(p3.x, p3.y, p3.z, globeRadius);
            if (s === 0) ctx.moveTo(p2.x, p2.y);
            else ctx.lineTo(p2.x, p2.y);
          }
          ctx.stroke();
        }

        const lonCount = 8;
        ctx.strokeStyle = `rgba(56, 189, 248, ${(globeLineAlpha * 0.78).toFixed(3)})`;
        for (let m = 0; m < lonCount; m++) {
          const lon = (m / lonCount) * Math.PI;
          ctx.beginPath();
          for (let s = 0; s <= ringSegments; s++) {
            const a = (s / ringSegments) * Math.PI * 2;
            const x0 = Math.cos(a) * globeRadius * Math.cos(lon);
            const y0 = Math.sin(a) * globeRadius;
            const z0 = Math.cos(a) * globeRadius * Math.sin(lon);
            const p3 = rotatePoint(x0, y0, z0, activeRotY, activeTiltX);
            const p2 = project(p3.x, p3.y, p3.z, globeRadius);
            if (s === 0) ctx.moveTo(p2.x, p2.y);
            else ctx.lineTo(p2.x, p2.y);
          }
          ctx.stroke();
        }
      }

      const projected = new Array<{
        x: number;
        y: number;
        z: number;
        alpha: number;
        size: number;
        color: string;
        isHub: boolean;
      }>(totalCount);

      for (let i = 0; i < totalCount; i++) {
        const p = particles[i];

        // Start coordinates scattered across all 4 corners of screen
        const cornerX = p.cx * width * 0.62;
        const cornerY = p.cy * height * 0.62;
        const cornerZ = p.cz * 240;

        // Compact spinning core cluster at center
        const clusterPt = rotatePoint(
          p.kx * globeRadius,
          p.ky * globeRadius,
          p.kz * globeRadius,
          clusterSpinAngle,
          0.35
        );

        // Target geodesic globe surface coordinate
        const globePt = rotatePoint(
          p.gx * globeRadius,
          p.gy * globeRadius,
          p.gz * globeRadius,
          activeRotY,
          activeTiltX
        );

        let worldX = clusterPt.x;
        let worldY = clusterPt.y;
        let worldZ = clusterPt.z;

        if (currentPhase === "corner_swarm") {
          const span = Math.max(0.25, 1 - p.delay);
          const localT = Math.max(0, Math.min(1, (swarmMasterT - p.delay) / span));
          const eased = easeOutCubic(localT);

          // Curved spiral vortex pull from corners to center cluster
          const arcPulse = Math.sin(eased * Math.PI) * 90 * p.swirlSign;
          const baseX = cornerX + (clusterPt.x - cornerX) * eased;
          const baseY = cornerY + (clusterPt.y - cornerY) * eased;
          const len = Math.hypot(baseX, baseY) || 1;
          const perpX = (-baseY / len) * arcPulse;
          const perpY = (baseX / len) * arcPulse;

          worldX = baseX + perpX;
          worldY = baseY + perpY;
          worldZ = cornerZ + (clusterPt.z - cornerZ) * eased;
        } else if (currentPhase === "cluster_spin") {
          worldX = clusterPt.x + (globePt.x - clusterPt.x) * expandT;
          worldY = clusterPt.y + (globePt.y - clusterPt.y) * expandT;
          worldZ = clusterPt.z + (globePt.z - clusterPt.z) * expandT;
        } else if (currentPhase === "globe_spin") {
          worldX = globePt.x;
          worldY = globePt.y;
          worldZ = globePt.z;
        } else if (currentPhase === "morph_to_intro") {
          const targetX = p.tx * width;
          const targetY = p.ty * height;
          const targetZ = p.tz * 160;
          worldX = globePt.x + (targetX - globePt.x) * morphT;
          worldY = globePt.y + (targetY - globePt.y) * morphT;
          worldZ = globePt.z + (targetZ - globePt.z) * morphT;
        }

        const pr = project(worldX, worldY, worldZ, globeRadius);
        const depthAlpha = Math.max(
          0.24,
          Math.min(1, (worldZ + globeRadius * 1.25) / (globeRadius * 2.2))
        );

        let alpha = depthAlpha;
        if (currentPhase === "morph_to_intro") {
          alpha = depthAlpha * Math.max(0, 1 - Math.max(0, (morphT - 0.55) / 0.45));
        }

        projected[i] = {
          x: pr.x,
          y: pr.y,
          z: worldZ,
          alpha,
          size: p.size * Math.min(1.4, pr.scale),
          color: p.color,
          isHub: p.isHub,
        };
      }

      // Network arcs on spinning globe
      const arcAlpha =
        currentPhase === "cluster_spin"
          ? Math.max(0, (expandT - 0.45) / 0.55) * 0.42
          : currentPhase === "globe_spin"
            ? 0.48
            : currentPhase === "morph_to_intro"
              ? Math.max(0, 0.48 * (1 - morphT * 1.6))
              : 0;

      if (arcAlpha > 0.02) {
        ctx.lineWidth = 1;
        for (const arc of arcs) {
          const pa = projected[arc.a];
          const pb = projected[arc.b];
          if (!pa || !pb) continue;
          if (pa.z < -globeRadius * 0.4 && pb.z < -globeRadius * 0.4) continue;

          ctx.strokeStyle = `rgba(186, 230, 253, ${(arcAlpha * Math.min(pa.alpha, pb.alpha)).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          const mx = (pa.x + pb.x) / 2;
          const my = (pa.y + pb.y) / 2;
          ctx.quadraticCurveTo(
            mx + (mx - width / 2) * 0.14,
            my + (my - height / 2) * 0.14,
            pb.x,
            pb.y
          );
          ctx.stroke();
        }
      }

      // Render square digital pixels back-to-front on pure black
      const sorted = [...projected].sort((a, b) => a.z - b.z);
      for (const pt of sorted) {
        ctx.globalAlpha = Math.max(0, Math.min(1, pt.alpha));
        ctx.fillStyle = pt.color;
        const s = Math.max(1.3, pt.size);
        ctx.fillRect(pt.x - s / 2, pt.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointerMove);
    };
  }, [lightweight]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

"use client";

import React, { useEffect, useRef } from "react";

interface RopeNode {
  x: number;
  y: number;
  oldX: number;
  oldY: number;
}

interface Droplet {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
}

interface VenomRope {
  anchorNormAngle: number;
  baseWidth: number;
  tipWidth: number;
  waveAmp: number;
  waveFreq: number;
  phase: number;
  lerpSpeed: number;
  coilDir: number;
  hasBranch: boolean;
  branchNodeIdx: number;
  nodes: RopeNode[];
  branchNodes: RopeNode[];
}

interface VenomSymbioteEffectProps {
  children: React.ReactNode;
  className?: string;
}

const MAX_ROPES = 12;
const MIN_ROPES = 3;
const SEGMENTS = 18; // 15-25 segments per rope
const BRANCH_SEGMENTS = 7;
const MAX_DROPLETS = 18;
const ACTIVATION_RADIUS = 200;
const RETRACT_MS = 400;
const FRAME_INTERVAL = 1000 / 60;

export default function VenomSymbioteEffect({
  children,
  className = "",
}: VenomSymbioteEffectProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonWrapRef = useRef<HTMLDivElement>(null);
  const eyesRef = useRef<SVGSVGElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const buttonWrap = buttonWrapRef.current;
    const eyesSvg = eyesRef.current;
    const canvas = canvasRef.current;
    if (!container || !buttonWrap || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Pre-allocate all ropes & nodes once (zero GC allocations inside RAF loop)
    const ropes: VenomRope[] = Array.from({ length: MAX_ROPES }, (_, i) => ({
      anchorNormAngle: (i / MAX_ROPES) * Math.PI * 2 + (Math.random() - 0.5) * 0.25,
      baseWidth: 6 + Math.random() * 4, // 6-10 px
      tipWidth: 1 + Math.random() * 1,  // 1-2 px
      waveAmp: 8 + Math.random() * 14,
      waveFreq: 2.5 + Math.random() * 2.5,
      phase: Math.random() * Math.PI * 2,
      lerpSpeed: 0.14 + Math.random() * 0.12,
      coilDir: i % 2 === 0 ? 1 : -1,
      hasBranch: i % 3 === 0,
      branchNodeIdx: 7 + (i % 4),
      nodes: Array.from({ length: SEGMENTS }, () => ({ x: 0, y: 0, oldX: 0, oldY: 0 })),
      branchNodes: Array.from({ length: BRANCH_SEGMENTS }, () => ({ x: 0, y: 0, oldX: 0, oldY: 0 })),
    }));

    const droplets: Droplet[] = Array.from({ length: MAX_DROPLETS }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      radius: 1.5,
      life: 0,
      maxLife: 0.6,
    }));

    let viewW = window.innerWidth;
    let viewH = window.innerHeight;
    let animId: number | null = null;
    let lastFrameTime = 0;

    let pointerX = -9999;
    let pointerY = -9999;
    let pointerActive = false;
    let proximity = 0;
    let targetProximity = 0;
    let isTouchingButton = false;
    let initializedNodes = false;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      canvas.width = viewW * dpr;
      canvas.height = viewH * dpr;
      canvas.style.width = `${viewW}px`;
      canvas.style.height = `${viewH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const getAnchorOnButton = (
      rect: DOMRect,
      angle: number,
      out: { x: number; y: number }
    ) => {
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      out.x = cx + Math.cos(angle) * (rect.width * 0.48);
      out.y = cy + Math.sin(angle) * (rect.height * 0.48);
    };

    const tempAnchor = { x: 0, y: 0 };

    const resetRopesToButton = (rect: DOMRect) => {
      for (let r = 0; r < MAX_ROPES; r++) {
        getAnchorOnButton(rect, ropes[r].anchorNormAngle, tempAnchor);
        for (let s = 0; s < SEGMENTS; s++) {
          const n = ropes[r].nodes[s];
          n.x = tempAnchor.x;
          n.y = tempAnchor.y;
          n.oldX = tempAnchor.x;
          n.oldY = tempAnchor.y;
        }
        for (let s = 0; s < BRANCH_SEGMENTS; s++) {
          const bn = ropes[r].branchNodes[s];
          bn.x = tempAnchor.x;
          bn.y = tempAnchor.y;
          bn.oldX = tempAnchor.x;
          bn.oldY = tempAnchor.y;
        }
      }
      initializedNodes = true;
    };

    const spawnDroplet = (x: number, y: number, vx: number, vy: number) => {
      for (let i = 0; i < MAX_DROPLETS; i++) {
        if (!droplets[i].active) {
          droplets[i].active = true;
          droplets[i].x = x;
          droplets[i].y = y;
          droplets[i].vx = vx;
          droplets[i].vy = vy;
          droplets[i].radius = 1.2 + Math.random() * 2.2;
          droplets[i].life = 0;
          droplets[i].maxLife = 0.35 + Math.random() * 0.35;
          break;
        }
      }
    };

    const drawVerletChain = (
      nodes: RopeNode[],
      count: number,
      baseW: number,
      tipW: number,
      alpha: number
    ) => {
      if (count < 3) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Viscous white symbiote glow
      ctx.shadowColor = "rgba(255, 255, 255, 0.55)";
      ctx.shadowBlur = 12;

      for (let i = 0; i < count - 1; i++) {
        const p0 = nodes[i];
        const p1 = nodes[i + 1];
        const t = i / (count - 1);
        const width = baseW * (1 - t) + tipW * t;

        const midX = (p0.x + p1.x) * 0.5;
        const midY = (p0.y + p1.y) * 0.5;
        const prevMidX = i === 0 ? p0.x : (nodes[i - 1].x + p0.x) * 0.5;
        const prevMidY = i === 0 ? p0.y : (nodes[i - 1].y + p0.y) * 0.5;

        // White symbiote body
        ctx.beginPath();
        ctx.moveTo(prevMidX, prevMidY);
        ctx.quadraticCurveTo(p0.x, p0.y, midX, midY);
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = width;
        ctx.stroke();

        // Glossy inner silver sheen on one side
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.moveTo(prevMidX - 0.8, prevMidY - 0.8);
        ctx.quadraticCurveTo(p0.x - 0.8, p0.y - 0.8, midX - 0.8, midY - 0.8);
        ctx.strokeStyle = t < 0.7 ? "rgba(226, 232, 240, 0.65)" : "rgba(255, 255, 255, 0.9)";
        ctx.lineWidth = Math.max(0.7, width * 0.28);
        ctx.stroke();
        ctx.shadowBlur = 12;
      }

      ctx.restore();
    };

    const render = (now: number) => {
      if (now - lastFrameTime < FRAME_INTERVAL) {
        animId = requestAnimationFrame(render);
        return;
      }
      const dt = Math.min(0.032, (now - (lastFrameTime || now)) * 0.001) || 0.016;
      lastFrameTime = now;
      const time = now * 0.001;

      const rect = container.getBoundingClientRect();
      if (!initializedNodes) {
        resetRopesToButton(rect);
      }

      // Smooth ~400ms retraction when leaving zone
      const retractStep = dt / (RETRACT_MS / 1000);
      if (targetProximity > proximity) {
        proximity = Math.min(targetProximity, proximity + dt * 4.5);
      } else {
        proximity = Math.max(targetProximity, proximity - retractStep);
      }

      ctx.clearRect(0, 0, viewW, viewH);

      // Tremble button slightly when cursor touches it + show Venom eyes when very close
      if (isTouchingButton && proximity > 0.7) {
        const jx = (Math.random() - 0.5) * 3.2;
        const jy = (Math.random() - 0.5) * 2.6;
        buttonWrap.style.transform = `translate3d(${jx.toFixed(1)}px, ${jy.toFixed(1)}px, 0)`;
      } else {
        buttonWrap.style.transform = "translate3d(0px, 0px, 0)";
      }

      if (eyesSvg) {
        const eyeOpacity = proximity > 0.72 ? Math.min(0.95, (proximity - 0.72) * 3.5) : 0;
        eyesSvg.style.opacity = eyeOpacity.toFixed(2);
      }

      if (proximity <= 0.005 && targetProximity === 0) {
        proximity = 0;
        if (eyesSvg) eyesSvg.style.opacity = "0";
        buttonWrap.style.transform = "translate3d(0px, 0px, 0)";
        animId = null;
        return;
      }

      const activeRopeCount = Math.round(
        MIN_ROPES + (MAX_ROPES - MIN_ROPES) * proximity
      );
      const speedBoost = 1 + proximity * 1.4;
      const btnCx = rect.left + rect.width * 0.5;
      const btnCy = rect.top + rect.height * 0.5;
      const dirToMouse = Math.atan2(pointerY - btnCy, pointerX - btnCx);

      for (let r = 0; r < activeRopeCount; r++) {
        const rope = ropes[r];
        const nodes = rope.nodes;

        // Anchor point on button contour (biased slightly toward pointer)
        const angleDiff = Math.atan2(
          Math.sin(dirToMouse - rope.anchorNormAngle),
          Math.cos(dirToMouse - rope.anchorNormAngle)
        );
        const anchorAngle = rope.anchorNormAngle + angleDiff * 0.35 * proximity;
        getAnchorOnButton(rect, anchorAngle, tempAnchor);

        nodes[0].x = tempAnchor.x;
        nodes[0].y = tempAnchor.y;

        // Target for the tip: either coil around button when touched, or stretch toward cursor
        let tipTargetX = tempAnchor.x;
        let tipTargetY = tempAnchor.y;

        if (targetProximity > 0) {
          if (isTouchingButton) {
            const coilAngle =
              anchorAngle + rope.coilDir * (1.2 + Math.sin(time * 3 + rope.phase) * 0.5);
            tipTargetX = btnCx + Math.cos(coilAngle) * (rect.width * 0.62);
            tipTargetY = btnCy + Math.sin(coilAngle) * (rect.height * 0.85);
          } else {
            const spread = ((r / activeRopeCount) - 0.5) * 28 * (1 - proximity * 0.5);
            const reach = 0.45 + 0.55 * proximity;
            tipTargetX =
              tempAnchor.x + (pointerX - tempAnchor.x) * reach + Math.cos(rope.phase) * spread;
            tipTargetY =
              tempAnchor.y + (pointerY - tempAnchor.y) * reach + Math.sin(rope.phase) * spread;
          }
        }

        // Viscous lerp on tip node
        const tip = nodes[SEGMENTS - 1];
        const lerpRate = rope.lerpSpeed * speedBoost;
        tip.x += (tipTargetX - tip.x) * lerpRate;
        tip.y += (tipTargetY - tip.y) * lerpRate;

        // Verlet integration + combined-sine organic wave for interior nodes
        const totalDist = Math.hypot(tip.x - nodes[0].x, tip.y - nodes[0].y);
        const segLen = Math.max(1, totalDist / (SEGMENTS - 1));

        for (let s = 1; s < SEGMENTS - 1; s++) {
          const n = nodes[s];
          const vx = (n.x - n.oldX) * 0.82;
          const vy = (n.y - n.oldY) * 0.82;
          n.oldX = n.x;
          n.oldY = n.y;

          const t = s / (SEGMENTS - 1);
          // Combined-sine organic noise along the rope
          const noise =
            Math.sin(time * rope.waveFreq * speedBoost + s * 0.45 + rope.phase) * 0.7 +
            Math.cos(time * 1.9 + s * 0.85 + rope.phase * 1.7) * 0.3;
          const wave = noise * rope.waveAmp * Math.sin(t * Math.PI) * proximity;
          const perp = anchorAngle + Math.PI * 0.5;

          const idealX = nodes[0].x + (tip.x - nodes[0].x) * t + Math.cos(perp) * wave;
          const idealY = nodes[0].y + (tip.y - nodes[0].y) * t + Math.sin(perp) * wave;

          n.x += vx + (idealX - n.x) * 0.28;
          n.y += vy + (idealY - n.y) * 0.28;
        }

        // Distance constraints (3 relaxation passes)
        for (let iter = 0; iter < 3; iter++) {
          nodes[0].x = tempAnchor.x;
          nodes[0].y = tempAnchor.y;
          for (let s = 0; s < SEGMENTS - 1; s++) {
            const a = nodes[s];
            const b = nodes[s + 1];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 0.001;
            const diff = (segLen - dist) / dist;
            if (s === 0) {
              b.x += dx * diff;
              b.y += dy * diff;
            } else {
              a.x -= dx * diff * 0.5;
              a.y -= dy * diff * 0.5;
              b.x += dx * diff * 0.5;
              b.y += dy * diff * 0.5;
            }
          }
        }

        const thickScale = 0.65 + 0.55 * proximity;
        drawVerletChain(
          nodes,
          SEGMENTS,
          rope.baseWidth * thickScale * proximity,
          rope.tipWidth,
          Math.min(0.95, proximity * 1.25)
        );

        // Secondary branching filament
        if (rope.hasBranch && proximity > 0.35) {
          const bOrigin = nodes[rope.branchNodeIdx];
          const bNodes = rope.branchNodes;
          bNodes[0].x = bOrigin.x;
          bNodes[0].y = bOrigin.y;
          const bAngle = anchorAngle + rope.coilDir * 0.65;
          const bLen = (18 + 30 * proximity) / BRANCH_SEGMENTS;
          for (let bs = 1; bs < BRANCH_SEGMENTS; bs++) {
            const waveB = Math.sin(time * 4 + bs + rope.phase) * 3;
            const prev = bNodes[bs - 1];
            bNodes[bs].x += (prev.x + Math.cos(bAngle) * bLen + waveB - bNodes[bs].x) * 0.35;
            bNodes[bs].y += (prev.y + Math.sin(bAngle) * bLen - bNodes[bs].y) * 0.35;
          }
          drawVerletChain(
            bNodes,
            BRANCH_SEGMENTS,
            rope.baseWidth * 0.45 * proximity,
            0.8,
            Math.min(0.85, proximity)
          );
        }

        // Occasional viscous symbiote droplet detaching from tip
        if (proximity > 0.45 && Math.random() < 0.04) {
          spawnDroplet(
            tip.x,
            tip.y,
            (Math.random() - 0.5) * 40,
            (Math.random() - 0.5) * 40
          );
        }
      }

      // Render & update symbiote droplets
      for (let i = 0; i < MAX_DROPLETS; i++) {
        const d = droplets[i];
        if (!d.active) continue;
        d.life += dt;
        if (d.life >= d.maxLife) {
          d.active = false;
          continue;
        }
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vy += 65 * dt; // subtle gravity
        const alpha = (1 - d.life / d.maxLife) * proximity;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = "rgba(255, 255, 255, 0.6)";
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (animId === null) {
        lastFrameTime = performance.now();
        animId = requestAnimationFrame(render);
      }
    };

    const updatePointer = (clientX: number, clientY: number) => {
      pointerX = clientX;
      pointerY = clientY;
      pointerActive = true;

      const rect = container.getBoundingClientRect();
      const dx = Math.max(rect.left - clientX, 0, clientX - rect.right);
      const dy = Math.max(rect.top - clientY, 0, clientY - rect.bottom);
      const dist = Math.hypot(dx, dy);

      isTouchingButton = dist === 0;

      if (dist <= ACTIVATION_RADIUS) {
        targetProximity = 1 - dist / ACTIVATION_RADIUS;
        targetProximity = Math.max(0.18, targetProximity);
        startLoop();
      } else if (targetProximity !== 0) {
        targetProximity = 0;
        isTouchingButton = false;
        startLoop();
      }
    };

    const onMouseMove = (e: MouseEvent) => updatePointer(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchEnd = () => {
      pointerActive = false;
      targetProximity = 0;
      isTouchingButton = false;
      startLoop();
    };
    const onMouseLeaveWindow = () => {
      if (pointerActive) {
        pointerActive = false;
        targetProximity = 0;
        isTouchingButton = false;
        startLoop();
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchstart", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    document.addEventListener("mouseleave", onMouseLeaveWindow);
    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchstart", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      document.removeEventListener("mouseleave", onMouseLeaveWindow);
      window.removeEventListener("resize", resizeCanvas);
      if (animId !== null) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      {/* Fullscreen Venom Canvas Overlay */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[110]"
      />

      {/* Button + Subtle Venom Eyes Bonus Overlay */}
      <div
        ref={buttonWrapRef}
        className="relative z-[115] inline-flex items-center justify-center will-change-transform"
      >
        {children}

        {/* Bonus: Two white almond-shaped Venom eyes emerging when cursor is very close */}
        <svg
          ref={eyesRef}
          viewBox="0 0 120 36"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 m-auto w-14 h-5 opacity-0 transition-opacity duration-200 z-20 drop-shadow-[0_0_6px_rgba(255,255,255,0.85)]"
        >
          <path
            d="M12 10 C24 6, 40 14, 48 26 C36 28, 20 22, 12 10 Z"
            fill="#ffffff"
          />
          <path
            d="M108 10 C96 6, 80 14, 72 26 C84 28, 100 22, 108 10 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </div>
  );
}

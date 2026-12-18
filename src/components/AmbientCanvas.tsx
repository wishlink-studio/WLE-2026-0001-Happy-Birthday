'use client';

import { useEffect, useRef } from 'react';

interface BokehOrb {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  hue: string;
  phase: number;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  color: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

const SPARK_COLORS = ['#f7d6d0', '#e5a49b', '#f6e0b5', '#f472b6', '#ffffff'];

export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    // 1. Golden Rose Bokeh Orbs
    const orbs: BokehOrb[] = Array.from({ length: 24 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 12 + Math.random() * 44,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.12 - Math.random() * 0.28,
      alpha: 0.05 + Math.random() * 0.12,
      hue: Math.random() > 0.45 ? '235, 164, 155' : '246, 224, 181',
      phase: Math.random() * Math.PI * 2,
    }));

    // 2. Drifting Velvet Rose Petals
    const petals: Petal[] = Array.from({ length: 18 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 6 + Math.random() * 8,
      vx: -0.35 + Math.random() * 0.7,
      vy: 0.45 + Math.random() * 0.75,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.03,
      color: Math.random() > 0.5 ? 'rgba(229, 148, 156, 0.42)' : 'rgba(246, 214, 195, 0.35)',
    }));

    // 3. Interactive Pointer Sparkle Trail
    const sparks: Spark[] = [];
    let lastSpawn = 0;

    const spawnSparks = (x: number, y: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.6 + Math.random() * 2.2;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4,
          life: 0,
          maxLife: 24 + Math.random() * 22,
          size: 1.5 + Math.random() * 2.8,
          color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
        });
      }
      if (sparks.length > 140) sparks.splice(0, sparks.length - 140);
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastSpawn < 32) return;
      lastSpawn = now;
      spawnSparks(e.clientX, e.clientY, 2);
    };

    const onPointerDown = (e: PointerEvent) => {
      spawnSparks(e.clientX, e.clientY, 10);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    let tick = 0;
    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, w, h);

      // Draw bokeh orbs
      for (const o of orbs) {
        o.x += o.vx;
        o.y += o.vy;
        if (o.y < -o.r * 2) {
          o.y = h + o.r;
          o.x = Math.random() * w;
        }
        if (o.x < -o.r) o.x = w + o.r;
        if (o.x > w + o.r) o.x = -o.r;

        const pulse = o.alpha * (0.7 + 0.3 * Math.sin(tick * 1.4 + o.phase));
        const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
        grad.addColorStop(0, `rgba(${o.hue}, ${pulse * 1.6})`);
        grad.addColorStop(0.6, `rgba(${o.hue}, ${pulse * 0.45})`);
        grad.addColorStop(1, `rgba(${o.hue}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw rose petals
      for (const p of petals) {
        p.x += p.vx + Math.sin(tick + p.rot) * 0.35;
        p.y += p.vy;
        p.rot += p.vRot;
        if (p.y > h + 20) {
          p.y = -20;
          p.x = Math.random() * w;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw interactive sparkles
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.03;
        s.life += 1;
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        const opacity = 1 - s.life / s.maxLife;
        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.fillStyle = s.color;
        ctx.translate(s.x, s.y);
        // 4-point star sparkle
        ctx.beginPath();
        ctx.moveTo(0, -s.size * 1.6);
        ctx.quadraticCurveTo(0, 0, s.size * 1.6, 0);
        ctx.quadraticCurveTo(0, 0, 0, s.size * 1.6);
        ctx.quadraticCurveTo(0, 0, -s.size * 1.6, 0);
        ctx.quadraticCurveTo(0, 0, 0, -s.size * 1.6);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}

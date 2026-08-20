"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  baseAlpha: number;
  floatOffset: number;
  depth: number; // 0..1, controls parallax multiplier
}

interface GradientOrb {
  x: number;
  y: number;
  radius: number;
  color: string;
  driftVx: number;
  driftVy: number;
  depth: number;
  phase: number;
}

export const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrollYRef = useRef(0);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 30 : 75;
    const particles: Particle[] = [];
    const gradientOrbs: GradientOrb[] = [];

    const colors = ["#00f0ff", "#9d4edd", "#ff007f", "#3a86ff"];

    // Initialize particles with depth layers
    for (let i = 0; i < particleCount; i++) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const baseAlpha = Math.random() * 0.45 + 0.15;
      const depth = Math.random(); // 0 = far, 1 = near
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        size: (Math.random() * 1.8 + 0.6) * (0.5 + depth * 0.5),
        color,
        alpha: baseAlpha,
        baseAlpha,
        floatOffset: Math.random() * Math.PI * 2,
        depth,
      });
    }

    // Initialize drifting gradient mesh orbs
    const orbColors = [
      "rgba(0, 240, 255, 0.04)",
      "rgba(157, 78, 221, 0.035)",
      "rgba(255, 0, 127, 0.03)",
      "rgba(58, 134, 255, 0.03)",
    ];
    const orbCount = isMobile ? 3 : 5;
    for (let i = 0; i < orbCount; i++) {
      gradientOrbs.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 200 + Math.random() * 350,
        color: orbColors[i % orbColors.length],
        driftVx: (Math.random() - 0.5) * 0.3,
        driftVy: (Math.random() - 0.5) * 0.2,
        depth: 0.2 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    let time = 0;

    const animate = () => {
      time += 0.012;
      const scrollY = scrollYRef.current;
      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;

      ctx.clearRect(0, 0, width, height);

      // === LAYER 1: Drifting Gradient Mesh Orbs (deepest, scroll-parallax) ===
      for (const orb of gradientOrbs) {
        // Drift motion
        orb.x += orb.driftVx + Math.sin(time * 0.5 + orb.phase) * 0.15;
        orb.y += orb.driftVy + Math.cos(time * 0.4 + orb.phase) * 0.1;

        // Wrap
        if (orb.x < -orb.radius) orb.x = width + orb.radius;
        if (orb.x > width + orb.radius) orb.x = -orb.radius;
        if (orb.y < -orb.radius) orb.y = height + orb.radius;
        if (orb.y > height + orb.radius) orb.y = -orb.radius;

        // Scroll-linked parallax offset
        const parallaxOffsetY = scrollY * orb.depth * 0.15;

        const grad = ctx.createRadialGradient(
          orb.x,
          orb.y - parallaxOffsetY % height,
          0,
          orb.x,
          orb.y - parallaxOffsetY % height,
          orb.radius
        );
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, "transparent");

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // === LAYER 2: Scrolling Cyber Grid Lines (continuous infinite scroll) ===
      const gridSize = 60;
      // Grid scrolls continuously and also shifts with page scroll for parallax
      const gridScrollOffset = (time * 12 + scrollY * 0.08) % gridSize;

      ctx.strokeStyle = "rgba(255, 255, 255, 0.018)";
      ctx.lineWidth = 1;

      // Vertical lines
      for (let x = -gridSize + gridScrollOffset; x < width + gridSize; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = -gridSize + gridScrollOffset; y < height + gridSize; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // === LAYER 2.5: Moving scan lines (subtle horizontal sweep) ===
      const scanLineY = ((time * 60) % (height + 200)) - 100;
      const scanGrad = ctx.createLinearGradient(0, scanLineY - 60, 0, scanLineY + 60);
      scanGrad.addColorStop(0, "transparent");
      scanGrad.addColorStop(0.5, "rgba(0, 240, 255, 0.02)");
      scanGrad.addColorStop(1, "transparent");
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanLineY - 60, width, 120);

      // === LAYER 3: Floating Particles with depth parallax ===
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Anti-gravity float oscillation
        p.x += p.vx + Math.sin(time + p.floatOffset) * 0.18;
        p.y += p.vy + Math.cos(time + p.floatOffset) * 0.18;

        // Wrap around boundaries
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Scroll-linked parallax: deeper particles shift more slowly
        const parallaxY = scrollY * (0.02 + p.depth * 0.1);
        const drawY = ((p.y - parallaxY) % height + height) % height;

        // Mouse magnetism / repulsion
        const dx = mouseX - p.x;
        const dy = mouseY - drawY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 130;

        if (dist < maxDist) {
          const force = (maxDist - dist) / maxDist;
          p.x -= (dx / dist) * force * 2;
          p.alpha = Math.min(1, p.baseAlpha + force * 0.4);
        } else {
          p.alpha = p.baseAlpha;
        }

        // Draw glowing particle
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, drawY, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Connect nearby particles with glowing neural lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const p2DrawY = ((p2.y - scrollY * (0.02 + p2.depth * 0.1)) % height + height) % height;
          const ndx = p.x - p2.x;
          const ndy = drawY - p2DrawY;
          const ndist = Math.sqrt(ndx * ndx + ndy * ndy);
          const linkDist = 100;

          if (ndist < linkDist) {
            const lineAlpha = (1 - ndist / linkDist) * 0.12;
            ctx.save();
            ctx.globalAlpha = lineAlpha;
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, drawY);
            ctx.lineTo(p2.x, p2DrawY);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
};

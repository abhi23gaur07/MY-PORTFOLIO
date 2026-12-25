import React, { useEffect, useRef } from 'react';

/**
 * CustomCursor - Refined Royal Fountain Ink Nib cursor with delicate ribbon trail.
 * Uses Royal Cobalt Blue ink on archival paper (light) and luminous Sapphire ink (dark).
 */
export default function CustomCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let pointer = { x: -100, y: -100 };
    let current = { x: -100, y: -100 };
    let isPointerActive = false;
    let trail = [];
    const MAX_TRAIL = 16;

    const handleMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (current.x === -100) {
        current.x = e.clientX;
        current.y = e.clientY;
      }
      const target = e.target;
      isPointerActive = Boolean(
        target?.closest?.('a, button, [role="button"], input, textarea, select, label')
      );
    };

    const handleLeave = () => {
      pointer.x = -100;
      pointer.y = -100;
      trail = [];
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    let rafId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const isDark = document.documentElement.classList.contains('dark');
      const inkRgb = isDark ? '126, 157, 255' : '29, 59, 196';
      const goldRgb = isDark ? '217, 180, 101' : '184, 142, 63';

      if (pointer.x !== -100) {
        current.x += (pointer.x - current.x) * 0.42;
        current.y += (pointer.y - current.y) * 0.42;

        trail.unshift({ x: current.x, y: current.y });
        if (trail.length > MAX_TRAIL) trail.pop();

        // Delicate Fountain Ink Ribbon Trail
        if (trail.length > 2) {
          for (let i = 0; i < trail.length - 1; i++) {
            const p0 = trail[i];
            const p1 = trail[i + 1];
            const progress = 1 - i / trail.length;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = `rgba(${inkRgb}, ${progress * (isDark ? 0.55 : 0.42)})`;
            ctx.lineWidth = Math.max(0.8, progress * (isPointerActive ? 4.2 : 2.8));
            ctx.lineCap = 'round';
            ctx.stroke();
          }
        }

        // Outer subtle royal ring on interactive targets
        ctx.beginPath();
        ctx.arc(current.x, current.y, isPointerActive ? 16 : 9, 0, Math.PI * 2);
        ctx.strokeStyle = isPointerActive
          ? `rgba(${goldRgb}, 0.85)`
          : `rgba(${inkRgb}, 0.35)`;
        ctx.lineWidth = isPointerActive ? 1.5 : 1;
        ctx.stroke();

        // Precision Ink Droplet Core
        ctx.beginPath();
        ctx.arc(current.x, current.y, isPointerActive ? 3.2 : 2.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${inkRgb}, 0.95)`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <canvas
      id="portfolio-cursor-canvas"
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh' }}
    />
  );
}

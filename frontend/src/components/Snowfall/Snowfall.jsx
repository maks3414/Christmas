import { useEffect, useRef } from 'react';
import './Snowfall.css';

export default function Snowfall({ layerClass = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let frameId;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const count = w < 520 ? 64 : 110;

    // Старт снежинок под нижней кромкой облаков (верхняя треть экрана)
    const getSpawnY = (randomInitial = false) => {
      const cloudBottom = h * 0.28;
      if (randomInitial) {
        return cloudBottom + Math.random() * (h * 0.62);
      }
      return cloudBottom + Math.random() * (h * 0.035);
    };

    const createFlake = (randomInitial = false) => ({
      x: Math.random() * w,
      y: getSpawnY(randomInitial),
      r: 1.5 + Math.random() * 2.4,
      vy: 0.24 + Math.random() * 0.42,
      vx: (Math.random() - 0.5) * 0.25,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.55 + Math.random() * 0.4,
    });

    let flakes = Array.from({ length: count }, () => createFlake(true));

    const onResize = () => {
      const prevW = w;
      const prevH = h;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;

      flakes = flakes.map((f) => {
        const nextX = prevW ? (f.x / prevW) * w : Math.random() * w;
        const nextY = prevH ? (f.y / prevH) * h : getSpawnY(true);
        return {
          ...f,
          x: nextX,
          y: Math.max(h * 0.27, Math.min(nextY, h * 0.9)),
        };
      });
    };

    window.addEventListener('resize', onResize);

    const tick = () => {
      ctx.clearRect(0, 0, w, h);

      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 250, 242, ${f.alpha})`;
        ctx.fill();

        f.phase += 0.012;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.phase) * 0.2;

        if (f.x < -6) {
          f.x = w + 6;
        } else if (f.x > w + 6) {
          f.x = -6;
        }

        if (f.y > h * 0.9) {
          f.y = getSpawnY(false);
          f.x = Math.random() * w;
        }
      }

      frameId = requestAnimationFrame(tick);
    };

    tick();
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className={`snowfall-canvas ${layerClass}`} aria-hidden="true" />;
}
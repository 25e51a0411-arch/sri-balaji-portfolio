import { useEffect, useRef } from "react";

// Lightweight canvas star-field with a few slow coral glows. Pauses when the tab is hidden.
export default function Starfield() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, ctx = c.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, raf, stars;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const init = () => {
      w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr;
      c.style.width = innerWidth + "px"; c.style.height = innerHeight + "px";
      const n = Math.round((innerWidth * innerHeight) / 16000);
      stars = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: (Math.random() * 1.2 + 0.3) * dpr, v: Math.random() * 0.08 + 0.02, p: Math.random() * 6.28, hot: Math.random() < 0.06 }));
    };
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.y -= s.v * dpr; if (s.y < -4) { s.y = h + 4; s.x = Math.random() * w; }
        const a = 0.35 + 0.35 * Math.sin(t / 1100 + s.p);
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283);
        ctx.fillStyle = s.hot ? `rgba(240,100,63,${a + 0.2})` : `rgba(236,232,227,${a})`; ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduce) raf = requestAnimationFrame(draw); };
    init(); draw(0);
    addEventListener("resize", init); document.addEventListener("visibilitychange", vis);
    if (!reduce) raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", init); document.removeEventListener("visibilitychange", vis); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60" />;
}

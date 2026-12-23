import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Starfield from "./Starfield";

// Per-section light positions (percent of viewport) for blobs a/b/c.
const MAP = {
  home: [[80, 18], [8, 78], [50, 45]], about: [[12, 22], [88, 70], [55, 90]], skills: [[85, 35], [15, 80], [50, 10]],
  projects: [[50, 20], [10, 60], [90, 85]], experience: [[88, 20], [12, 55], [50, 90]], achievements: [[20, 30], [82, 78], [60, 15]], contact: [[50, 75], [10, 20], [90, 30]],
};
export default function Ambient() {
  const root = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => {
    const el = root.current, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = (k) => (MAP[k] || MAP.home).forEach(([x, y], i) => { el.style.setProperty(`--x${i}`, x + "%"); el.style.setProperty(`--y${i}`, y + "%"); });
    apply("home");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && apply(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    const watch = () => Object.keys(MAP).forEach((id) => { const s = document.getElementById(id); s && io.observe(s); });
    watch(); const t = setTimeout(watch, 600);
    let mx = 0, my = 0, cx = 0, cy = 0, raf;
    const move = (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    const tick = () => { cx += (mx - cx) * 0.05; cy += (my - cy) * 0.05; el.style.setProperty("--px", cx.toFixed(4)); el.style.setProperty("--py", cy.toFixed(4)); raf = requestAnimationFrame(tick); };
    if (!reduce) { addEventListener("pointermove", move, { passive: true }); raf = requestAnimationFrame(tick); }
    return () => { io.disconnect(); clearTimeout(t); removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, [pathname]);
  return (
    <div ref={root} aria-hidden="true" className="ambient pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="amb-base" />
      <div className="amb-grid" />
      {[0, 1, 2].map((i) => <div key={i} className={`amb-blob amb-blob-${i}`}><span /></div>)}
      <div className="amb-beam amb-beam-1" /><div className="amb-beam amb-beam-2" />
      <Starfield />
      <div className="amb-grain" />
      <div className="amb-vignette" />
    </div>
  );
}

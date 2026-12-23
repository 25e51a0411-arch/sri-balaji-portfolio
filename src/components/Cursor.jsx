import { useEffect, useRef } from "react";

// Dot + ring cursor. Hidden on touch and for reduced motion. Native cursor stays in text fields.
export default function Cursor() {
  const root = useRef(null), dot = useRef(null), ring = useRef(null), trail = useRef(null);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("has-cursor");
    let x = -200, y = -200, rx = x, ry = y, tx = x, ty = y, raf, mode = "";
    const setMode = (m) => { if (m === mode) return; mode = m; root.current.dataset.mode = m; };
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      const t = e.target.closest?.("a,button,[role=button],summary,label,[data-cursor],input,textarea,select");
      if (!t) setMode("");
      else if (t.matches("input,textarea,select")) setMode("text");
      else if (t.closest("[data-cursor=view]")) setMode("view");
      else setMode("link");
    };
    const leave = () => { x = y = -200; };
    const tick = () => {
      rx += (x - rx) * 0.2; ry += (y - ry) * 0.2; tx += (x - tx) * 0.09; ty += (y - ty) * 0.09;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      if (trail.current) trail.current.style.transform = `translate3d(${tx}px,${ty}px,0)`;
      raf = requestAnimationFrame(tick);
    };
    addEventListener("pointermove", move, { passive: true }); document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(tick);
    return () => { removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); document.documentElement.classList.remove("has-cursor"); };
  }, []);
  return (
    <div ref={root} aria-hidden="true" className="cursor-root pointer-events-none fixed inset-0 z-[300] hidden md:block">
      <div ref={trail} className="absolute left-0 top-0"><span className="cur-trail" /></div>
      <div ref={ring} className="absolute left-0 top-0"><span className="cur-ring"><span className="cur-label">view&nbsp;→</span></span></div>
      <div ref={dot} className="absolute left-0 top-0"><span className="cur-dot" /></div>
    </div>
  );
}

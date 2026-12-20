import { useEffect, useRef, useState } from "react";

// Dot + follower. Shows a label over elements with data-cursor-label. Off on touch / reduced motion.
export default function Cursor() {
  const root = useRef(null), dot = useRef(null), ring = useRef(null);
  const [label, setLabel] = useState("");
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("has-cursor");
    let x = -200, y = -200, rx = x, ry = y, raf, mode = "", lab = "";
    const set = (m, l = "") => { if (m !== mode) { mode = m; root.current.dataset.mode = m; } if (l !== lab) { lab = l; setLabel(l); } };
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      const t = e.target.closest?.("[data-cursor-label],a,button,[role=button],summary,label,input,textarea,select");
      if (!t) set(""); else if (t.matches("input,textarea,select")) set("text");
      else { const l = t.closest("[data-cursor-label]")?.dataset.cursorLabel; l ? set("label", l) : set("link"); }
    };
    const leave = () => { x = y = -200; };
    const tick = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      raf = requestAnimationFrame(tick);
    };
    addEventListener("pointermove", move, { passive: true }); document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(tick);
    return () => { removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); document.documentElement.classList.remove("has-cursor"); };
  }, []);
  return (
    <div ref={root} aria-hidden="true" className="cursor-root pointer-events-none fixed inset-0 z-[500] hidden md:block">
      <div ref={ring} className="absolute left-0 top-0"><span className="cur-ring"><span className="cur-label">{label}</span></span></div>
      <div ref={dot} className="absolute left-0 top-0"><span className="cur-dot" /></div>
    </div>
  );
}

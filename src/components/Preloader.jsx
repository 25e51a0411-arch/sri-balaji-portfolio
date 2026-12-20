import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader({ onDone }) {
  const [show, setShow] = useState(() => !sessionStorage.getItem("sbc-loaded"));
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!show) return onDone();
    document.documentElement.style.overflow = "hidden";
    const dur = matchMedia("(prefers-reduced-motion: reduce)").matches ? 300 : 1500, t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => { sessionStorage.setItem("sbc-loaded", "1"); document.documentElement.style.overflow = ""; setShow(false); onDone(); }, 220);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); document.documentElement.style.overflow = ""; };
  }, []); // eslint-disable-line
  return (
    <AnimatePresence>
      {show && (
        <motion.div key="pre" role="status" aria-label={`Loading ${n}%`} className="fixed inset-0 z-[600] flex flex-col items-center justify-center bg-paper"
          exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
          <div className="relative">
            <div aria-hidden="true" className="flex items-end gap-2">
              {[0, 1, 2].map((i) => (
                <motion.span key={i} className={`block ${i === 1 ? "h-20 w-12 bg-burgblock" : "h-14 w-12 bg-block"}`} initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 + i * 0.12, type: "spring", stiffness: 120, damping: 14 }} />
              ))}
            </div>
            <p className="mt-6 text-center font-display text-4xl font-medium tracking-tight">sbc<span className="text-burgundy">.</span></p>
          </div>
          <div className="mt-10 w-56"><div className="h-px bg-line"><div className="h-px bg-burgundy" style={{ width: `${n}%` }} /></div>
            <p className="mt-3 text-right font-display text-sm tabular-nums">{n}%</p></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

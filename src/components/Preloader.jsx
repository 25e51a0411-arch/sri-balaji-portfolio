import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader({ onDone }) {
  const [show, setShow] = useState(() => !sessionStorage.getItem("sbc-loaded"));
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!show) return onDone();
    document.documentElement.style.overflow = "hidden";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = reduce ? 100 : 900, t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => { sessionStorage.setItem("sbc-loaded", "1"); document.documentElement.style.overflow = ""; setShow(false); onDone(); }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); document.documentElement.style.overflow = ""; };
  }, []); // eslint-disable-line
  return (
    <AnimatePresence>
      {show && (
        <motion.div key="pre" role="status" aria-label={`Loading ${n}%`} className="fixed inset-0 z-[200] flex flex-col justify-between bg-ink p-6 sm:p-10"
          exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
          <p className="label">sri—balaji / portfolio 2026</p>
          <div className="relative self-center">
            <motion.div aria-hidden="true" className="absolute -inset-16 rounded-full bg-coral/25 blur-3xl" animate={{ opacity: [0.4, 0.9, 0.4], scale: [0.9, 1.1, 0.9] }} transition={{ duration: 2.4, repeat: Infinity }} />
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative font-display text-[clamp(4rem,16vw,11rem)] font-medium leading-none tracking-tight text-coral">sbc<span className="text-bone">—</span></motion.p>
          </div>
          <div>
            <div className="mb-3 h-px w-full bg-line"><div className="h-px bg-coral" style={{ width: `${n}%` }} /></div>
            <p className="font-display text-6xl tabular-nums sm:text-8xl">{String(n).padStart(3, "0")}<span className="text-coral">%</span></p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

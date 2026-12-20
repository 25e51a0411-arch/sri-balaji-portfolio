import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
export default function Magnetic({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 }), y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const on = () => matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <motion.div ref={ref} style={{ x, y }} className={`inline-block ${className}`}
      onPointerMove={(e) => { if (!on()) return; const r = ref.current.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * strength); y.set((e.clientY - r.top - r.height / 2) * strength); }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>{children}</motion.div>
  );
}

import { motion, useScroll, useSpring } from "framer-motion";

export function Reveal({ children, className = "", delay = 0, y = 24 }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

// Oversized numbered heading, e.g. 01 / 2.0 / 03
export function Num({ n, title, sub, className = "" }) {
  return (
    <div className={`flex items-end gap-4 ${className}`}>
      <motion.span initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-[clamp(3.5rem,9vw,7rem)] font-medium leading-[0.85] tracking-tight text-navy">{n}</motion.span>
      <Reveal className="pb-1.5" delay={0.1}>
        <p className="label !text-sky-900/60 !text-[#6f93b8]">{sub}</p>
        <h2 className="font-display text-sm font-medium uppercase tracking-[0.3em] sm:text-base">{title}</h2>
      </Reveal>
    </div>
  );
}

export function Chip({ children }) {
  return <span className="rounded-full border border-navy/25 px-2.5 py-0.5 font-mono text-[11px] text-navy/70">{children}</span>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return <motion.div aria-hidden="true" style={{ scaleX, transformOrigin: "left" }} className="fixed inset-x-0 top-0 z-[80] h-[3px] bg-burgundy" />;
}

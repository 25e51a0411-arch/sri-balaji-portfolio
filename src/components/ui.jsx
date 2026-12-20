import { motion, useScroll, useSpring } from "framer-motion";
export const ease = [0.22, 1, 0.36, 1];

export function Reveal({ children, className = "", delay = 0, y = 24 }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.9, delay, ease }}>{children}</motion.div>
  );
}

// Words rise out of a mask when scrolled into view.
export function RevealText({ text, className = "", delay = 0 }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.14em] align-bottom">
          <motion.span className="inline-block" initial={{ y: "110%" }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: delay + i * 0.05, ease }}>{w}&nbsp;</motion.span>
        </span>
      ))}
    </span>
  );
}

// Oversized section numeral + title, as in the reference.
export function SectionTitle({ no, title, note }) {
  return (
    <div className="flex items-end gap-5">
      <motion.span initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease }} className="font-display text-[clamp(3.5rem,9vw,6rem)] font-light leading-[0.85] tracking-tight">{no}</motion.span>
      <Reveal className="pb-1" delay={0.1}>
        <h2 className="font-display text-lg font-medium tracking-[0.2em] sm:text-xl">{title}</h2>
        {note && <p className="mt-1 text-sm text-mute">{note}</p>}
      </Reveal>
    </div>
  );
}

export function Chip({ children }) {
  return <span className="rounded-full border border-ink/25 px-2.5 py-0.5 text-xs text-ink/80">{children}</span>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return <motion.div aria-hidden="true" style={{ scaleX, transformOrigin: "left" }} className="fixed inset-x-0 top-0 z-[90] h-[3px] bg-burgundy" />;
}

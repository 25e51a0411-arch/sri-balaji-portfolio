import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useScroll, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
export const ease = [0.22, 1, 0.36, 1];

export function Reveal({ children, className = "", delay = 0, y = 28 }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.9, delay, ease }}>
      {children}
    </motion.div>
  );
}

// Words slide up out of a mask when scrolled into view.
export function RevealText({ text, className = "", delay = 0 }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span className="inline-block" initial={{ y: "110%" }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: delay + i * 0.05, ease }}>{w}&nbsp;</motion.span>
        </span>
      ))}
    </span>
  );
}

// Words brighten as you scroll through the paragraph.
export function ScrollFill({ text, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current.querySelectorAll("[data-w]"), { opacity: 0.18 }, { opacity: 1, stagger: 0.12, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 50%", scrub: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <p ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i) => <span key={i} data-w aria-hidden="true" className="mr-[0.26em] inline-block">{w}</span>)}
    </p>
  );
}

export function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduced()) return setV(to);
    const c = animate(0, to, { duration: 1.8, ease: "easeOut", onUpdate: (l) => setV(Math.round(l)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

export function SectionHead({ no, title, statement, aside }) {
  return (
    <div className="pt-28 sm:pt-40">
      <h2 className="font-display text-[clamp(3rem,9vw,7.5rem)] font-light leading-[0.95] tracking-tight text-bone/60"><RevealText text={title} /></h2>
      <Reveal className="mt-10 grid items-start gap-6 md:grid-cols-[1fr_2fr_1fr]" delay={0.1}>
        <div className="flex gap-4 border-l border-bone/30 pl-4"><div><p className="font-mono text-sm">{no}</p><p className="label !text-[10px]">sri—balaji</p></div></div>
        <p className="font-display text-2xl leading-snug sm:text-3xl">{statement}</p>
        <p className="text-xs leading-5 text-mute md:text-right">{aside}</p>
      </Reveal>
    </div>
  );
}

export function Chip({ children }) {
  return <span className="border border-bone/20 px-2.5 py-1 font-mono text-[11px] text-bone/75">{children}</span>;
}

export function ArrowBtn({ className = "" }) {
  return <span aria-hidden="true" className={`grid h-10 w-10 place-items-center bg-coral text-ink transition group-hover:translate-x-1 ${className}`}>→</span>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return <motion.div aria-hidden="true" style={{ scaleX, transformOrigin: "left" }} className="fixed inset-x-0 top-0 z-[90] h-[2px] bg-coral" />;
}

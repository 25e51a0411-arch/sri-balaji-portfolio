import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReady } from "../lib/ready";
import { siteConfig } from "../config/site";
import Magnetic from "./Magnetic";

const ease = [0.22, 1, 0.36, 1];
const roles = ["Electronics & Communication Engineering Student", "Embedded Systems Enthusiast", "Hardware & IoT Project Builder", "Technology Explorer"];
// l/t/w in percent of the composition; d = parallax depth; to/label make a block a real link.
const blocks = [
  { l: 6, t: 8, w: 9, d: 0.4 }, { l: 11, t: 50, w: 10, d: 1, to: "/#about", label: "About", fig: "laptop" }, { l: 23, t: 61, w: 11, d: 1.3 },
  { l: 40, t: 51, w: 9, d: 0.8, to: "/#projects", label: "Projects", fig: "chip" }, { l: 57, t: 69, w: 10, d: 1.5 }, { l: 79, t: 43, w: 8, d: 0.6, to: "/#contact", label: "Contact", fig: "wave" },
];

function Figure({ kind }) {
  const c = "rgb(var(--sky))";
  return (
    <svg viewBox="0 0 40 60" aria-hidden="true" className="absolute -top-[62%] left-[18%] w-[38%] overflow-visible">
      <circle cx="20" cy="9" r="6" fill={c} />
      <path d="M12 56V28q0-8 8-8t8 8v28M12 34l-6 14M28 34l6 14" fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" />
      {kind === "laptop" && <path d="M8 46h24l-3-8H11z" fill="none" stroke={c} strokeWidth="2.5" />}
      {kind === "chip" && <rect x="29" y="36" width="12" height="12" rx="2" fill="none" stroke={c} strokeWidth="2.5" />}
      {kind === "wave" && <path d="M28 34l8-12" stroke={c} strokeWidth="4" strokeLinecap="round" />}
    </svg>
  );
}

function RoleCycle() {
  const [i, setI] = useState(0);
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2800); return () => clearInterval(t); }, []);
  return (
    <p className="relative h-[2.6em] font-display text-2xl font-light leading-tight sm:h-[1.4em] sm:text-3xl" aria-live="off">
      <AnimatePresence mode="wait">
        <motion.span key={i} className="absolute inset-0 text-burgundy" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -24, opacity: 0 }} transition={{ duration: 0.5, ease }}>{roles[i]}</motion.span>
      </AnimatePresence>
      <span className="sr-only">{roles.join(", ")}</span>
    </p>
  );
}

export default function Intro() {
  const ready = useReady();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 }), sy = useSpring(my, { stiffness: 60, damping: 18 });
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(pointer: fine)").matches) return;
    const m = (e) => { mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5); };
    addEventListener("pointermove", m, { passive: true }); return () => removeEventListener("pointermove", m);
  }, [mx, my]);
  const abs = (l, t) => ({ left: `${l}%`, top: `${t}%` });
  return (
    <section id="home" className="shell pt-24 sm:pt-28" aria-label="Introduction">
      <div className="relative mx-auto aspect-[10/11] w-full select-none [container-type:inline-size] sm:aspect-[16/9]">
        {[[78, 10, 11, 0], [86, 70, 9, 1.2], [4, 78, 7, 0.6]].map(([l, t, w, d], i) => (
          <motion.div key={i} aria-hidden="true" className="absolute aspect-square rounded-full bg-sky/70 blur-[1px]" style={{ ...abs(l, t), width: `${w}%`, x: useTransform(sx, (v) => v * -30 * (i + 1)), y: useTransform(sy, (v) => v * -20 * (i + 1)) }}
            animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: d }} />
        ))}
        <p aria-hidden="true" className="absolute left-[8%] top-[3%] text-[max(2.3cqw,10px)] tracking-[0.5em] text-ink/35">embedded systems</p>

        {blocks.map((b, i) => {
          const inner = (<><span className="absolute inset-0 bg-gradient-to-br from-white/15 to-transparent" />{b.fig && <Figure kind={b.fig} />}</>);
          const style = { ...abs(b.l, b.t), width: `${b.w}%`, x: useTransform(sx, (v) => v * 22 * b.d), y: useTransform(sy, (v) => v * 16 * b.d) };
          const motionProps = { initial: { y: "-130%", opacity: 0, rotate: -8 }, animate: ready ? { y: 0, opacity: 1, rotate: 0 } : {}, transition: { type: "spring", stiffness: 90, damping: 14, delay: 0.1 + i * 0.12 } };
          return b.to
            ? <motion.div key={i} className="absolute aspect-square" style={style} {...motionProps}><Link to={b.to} data-cursor-label={b.label} aria-label={`Go to ${b.label}`} className="relative block h-full w-full bg-block transition-transform duration-300 hover:-translate-y-2">{inner}</Link></motion.div>
            : <motion.div key={i} aria-hidden="true" className="absolute aspect-square bg-block" style={style} {...motionProps}>{inner}</motion.div>;
        })}
        <Link to="/#skills" data-cursor-label="Skills" aria-label="Go to Skills" className="absolute block aspect-square bg-burgblock transition-transform duration-300 hover:-translate-y-2" style={{ ...abs(47, 31), width: "8%" }} />

        <motion.div className="absolute flex h-[15%] w-[74%] items-center justify-center bg-burgblock font-display text-[9.5cqw] font-medium leading-none text-white sm:w-[52%] sm:text-[max(7cqw,26px)]" style={{ ...abs(14, 20), transformOrigin: "left" }}
          initial={{ scaleX: 0 }} animate={ready ? { scaleX: 1 } : {}} transition={{ duration: 0.9, delay: 0.5, ease }}>2026–2027</motion.div>

        <h1 className="absolute left-[10%] z-10 font-display font-bold leading-[0.88] tracking-tight sm:left-[40%]" style={{ top: "44%" }} aria-label="Portfolio of Sri Balaji Chekka">
          {["portfo", "lio"].map((w, i) => (
            <span key={w} aria-hidden="true" className="block overflow-hidden"><motion.span className={`block text-[21cqw] sm:text-[max(14cqw,48px)] ${i ? "text-ink" : "text-burgundy"}`} initial={{ y: "100%" }} animate={ready ? { y: 0 } : {}} transition={{ duration: 0.9, delay: 0.9 + i * 0.12, ease }}>{w}</motion.span></span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.5 }} className="absolute left-[10%] z-10 text-[max(2.4cqw,12px)] text-ink/70 sm:left-[40%]" style={{ top: "88%" }}>
          by <strong className="font-display text-[max(3.4cqw,15px)] font-bold text-ink">{siteConfig.name.toLowerCase()}</strong>
        </motion.p>
      </div>

      <div className="mt-6 grid items-end gap-8 md:grid-cols-[1.2fr_1fr]">
        <div><RoleCycle /><p className="mt-4 max-w-xl text-ink/75">I build intelligent hardware systems, embedded applications, and creative technology solutions. Based at {siteConfig.college}, currently in my second year of B.Tech ECE.</p></div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Magnetic><Link to="/#projects" className="pill-solid" data-cursor-label="Explore">Explore My Work</Link></Magnetic>
          <Magnetic><Link to="/#contact" className="pill">Contact Me</Link></Magnetic>
        </div>
      </div>
      <div aria-hidden="true" className="mt-12 flex flex-col items-center gap-2"><span className="text-xs text-mute">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-line"><motion.span className="absolute inset-x-0 h-4 bg-burgundy" animate={{ y: [-16, 40] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} /></span></div>
    </section>
  );
}

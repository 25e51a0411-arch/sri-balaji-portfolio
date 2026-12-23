import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Download } from "lucide-react";
import { useReady } from "../lib/ready";
import { siteConfig } from "../config/site";
import { projects } from "../data/projects";
import Magnetic from "./Magnetic";
import ProjectCover from "./ProjectCover";

const ease = [0.22, 1, 0.36, 1];
function Chars({ text, ready, delay = 0, className = "" }) {
  return (
    <span className={`block ${className}`} aria-label={text}>
      {text.split("").map((c, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.2em] -mb-[0.1em] align-bottom">
          <motion.span className="inline-block" initial={{ y: "115%" }} animate={ready ? { y: 0 } : {}} transition={{ duration: 0.9, delay: delay + i * 0.035, ease }}>{c === " " ? "\u00A0" : c}</motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const ready = useReady();
  const box = useRef(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [8, -8]), { stiffness: 80, damping: 15 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-10, 10]), { stiffness: 80, damping: 15 });
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const m = (e) => { mx.set((e.clientX / innerWidth) * 2 - 1); my.set((e.clientY / innerHeight) * 2 - 1); };
    addEventListener("pointermove", m); return () => removeEventListener("pointermove", m);
  }, [mx, my]);
  const fade = (d) => ({ initial: { opacity: 0, y: 24 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 0.9, delay: d * 0.5, ease } });
  return (
    <section id="home" ref={box} className="relative flex min-h-[100svh] items-center overflow-hidden pt-24">
      <motion.div aria-hidden="true" className="absolute -right-40 top-1/4 h-[560px] w-[560px] rounded-full bg-coral/25 blur-[120px]" animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.85, 0.5] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} />
      <div className="shell relative grid items-center gap-12 pb-24 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <motion.p {...fade(0.1)} className="label mb-6 flex items-center gap-3"><span className="h-px w-10 bg-coral" />001 / portfolio 2026–27</motion.p>
          <h1 className="font-display text-[clamp(3.4rem,10.5vw,9rem)] font-light leading-[0.92] tracking-[-0.035em]">
            <Chars text="Sri Balaji" ready={ready} delay={0.2} />
            <Chars text="Chekka" ready={ready} delay={0.5} className="text-coral" />
          </h1>
          <motion.p {...fade(1.0)} className="mt-8 max-w-xl font-display text-xl text-bone sm:text-2xl">Embedded Systems &amp; Electronics Engineering Student.</motion.p>
          <motion.p {...fade(1.15)} className="mt-4 max-w-lg text-mute">I build intelligent hardware systems, embedded applications, and creative technology solutions.</motion.p>
          <motion.div {...fade(1.3)} className="mt-9 flex flex-wrap gap-3">
            <Magnetic><Link to="/#projects" className="pill-solid">View my work →</Link></Magnetic>
            <Magnetic><Link to="/#contact" className="pill">Contact me</Link></Magnetic>
            <Magnetic><a href={siteConfig.resumeUrl} download className="pill"><Download size={14} /> Resume</a></Magnetic>
          </motion.div>
        </div>
        <motion.div {...fade(0.8)} className="relative mx-auto w-full max-w-md [perspective:1000px]">
          <motion.div style={{ rotateX: rx, rotateY: ry }} animate={ready ? { y: [0, -14, 0] } : {}} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="relative">
            <div aria-hidden="true" className="absolute -inset-3 bg-gradient-to-br from-coral/50 to-transparent blur-2xl" />
            <div className="relative border border-line bg-card p-3">
              <div className="mb-3 flex items-center justify-between"><span className="label">featured / 001</span><span className="h-2 w-2 rounded-full bg-coral" /></div>
              <Link to={`/projects/${projects[0].slug}`} data-cursor="view" className="relative block aspect-[16/10] overflow-hidden" aria-label="Open featured project"><ProjectCover project={projects[0]} /></Link>
              <p className="mt-3 font-display text-lg">{projects[0].title}</p>
              <p className="label mt-1">esp32 · iot · fall detection</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
      <motion.div {...fade(1.6)} className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex" aria-hidden="true">
        <span className="label !text-[10px]">scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-line"><motion.span className="absolute inset-x-0 h-4 bg-coral" animate={{ y: [-16, 40] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} /></span>
      </motion.div>
    </section>
  );
}

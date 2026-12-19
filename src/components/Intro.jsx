import { motion } from "framer-motion";
import { siteConfig } from "../config/site";

const squares = [
  { l: 6, t: 8, w: 9 }, { l: 11, t: 50, w: 10 }, { l: 23, t: 61, w: 11 },
  { l: 40, t: 51, w: 9 }, { l: 57, t: 69, w: 10 }, { l: 79, t: 43, w: 8 },
];
const ease = [0.22, 1, 0.36, 1];
const abs = (l, t) => ({ left: `${l}%`, top: `${t}%` });

export default function Intro() {
  return (
    <section id="top" className="shell pt-6 sm:pt-10" aria-label="Introduction">
      <div className="relative mx-auto aspect-[10/11] w-full select-none overflow-hidden [container-type:inline-size] sm:aspect-[16/10]">
        {/* soft blue circles */}
        {[[78, 10, 11, 0], [86, 70, 9, 1.2], [4, 78, 7, 0.6]].map(([l, t, w, d], i) => (
          <motion.div key={i} aria-hidden="true" className="absolute aspect-square rounded-full bg-sky blur-[2px]" style={{ ...abs(l, t), width: `${w}%` }}
            animate={{ y: [0, -14, 0] }} transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: d }} />
        ))}

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1 }}
          className="absolute left-[8%] top-[3%] font-mono text-[max(2.2cqw,10px)] uppercase tracking-[0.5em] text-navy/40">
          embedded systems
        </motion.p>

        {/* navy blocks stacking in */}
        {squares.map((s, i) => (
          <motion.div key={i} aria-hidden="true" className="absolute aspect-square bg-navy" style={{ ...abs(s.l, s.t), width: `${s.w}%` }}
            initial={{ y: "-120%", opacity: 0, rotate: -8 }} animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.15 + i * 0.12 }}>
            <span className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
          </motion.div>
        ))}
        <motion.div aria-hidden="true" className="absolute aspect-square bg-burgundy" style={{ ...abs(47, 31), width: "8%" }}
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.9, type: "spring" }} />

        {/* years block */}
        <motion.div className="absolute flex w-[74%] items-center justify-center bg-burgundy px-[2%] font-display text-[9.5cqw] sm:w-[52%] sm:text-[max(7cqw,26px)] font-medium leading-none text-white"
          style={{ ...abs(14, 20), height: "15%", transformOrigin: "left" }}
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay: 0.5, ease }}>
          <span>2026–2027</span>
        </motion.div>

        {/* PORTFOLIO */}
        <h1 className="absolute left-[10%] z-10 font-display font-bold leading-[0.88] tracking-tight sm:left-[40%]" style={{ top: "44%" }} aria-label="Portfolio">
          {["portfo", "lio"].map((w, i) => (
            <span key={w} className="block overflow-hidden">
              <motion.span className={`block text-[21cqw] sm:text-[max(15cqw,48px)] ${i ? "text-navy" : "text-burgundy"}`} initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.9 + i * 0.12, ease }}>{w}</motion.span>
            </span>
          ))}
        </h1>

        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }}
          className="absolute left-[10%] z-10 font-mono text-[max(2.4cqw,11px)] text-navy/70 sm:left-[40%]" style={{ top: "88%" }}>
          by <strong className="font-display text-[max(3.4cqw,14px)] lowercase text-navy">{siteConfig.name}</strong>
        </motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7 }}
          className="absolute right-[4%] top-[40%] hidden whitespace-nowrap font-mono text-[max(1.6cqw,10px)] uppercase tracking-[0.3em] text-navy/35 [writing-mode:vertical-rl] sm:block">
          iot · electronics · hardware
        </motion.p>
        </div>
      <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-navy/40">B.Tech ECE · 2nd year · scroll ↓</p>
    </section>
  );
}

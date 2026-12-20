import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Download } from "lucide-react";
import { Chip, Reveal, SectionTitle } from "./ui";
import Magnetic from "./Magnetic";
import { siteConfig } from "../config/site";
import { journeySteps } from "../data/journey";
import { education } from "../data/experience";

const interests = ["Embedded systems", "Electronics", "IoT", "Practical hardware development"];
const steps = [
  ...education.map((e) => ({ title: e.title, year: e.when, summary: e.text, details: [e.place] })),
  ...journeySteps.map((s) => ({ title: s.title, year: s.year, summary: s.summary, details: s.details })),
];

function IdCard() {
  const [ok, setOk] = useState(false);
  const ref = useRef(null);
  useEffect(() => { const i = new Image(); i.onload = () => setOk(true); i.src = siteConfig.photoUrl || ""; }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  return (
    <div ref={ref} className="relative mx-auto w-[min(300px,80vw)] pt-28" data-cursor-label="Hello">
      <div aria-hidden="true" className="absolute left-1/2 top-0 h-32 w-4 -translate-x-1/2 bg-burgblock" />
      <motion.div initial={{ rotate: -5, y: -40, opacity: 0 }} whileInView={{ rotate: 2, y: 0, opacity: 1 }} viewport={{ once: true }} whileHover={{ rotate: 0, y: -8 }} transition={{ type: "spring", stiffness: 80, damping: 12 }}
        className="relative origin-top rounded-2xl bg-card p-4 shadow-[0_24px_50px_-24px_rgb(var(--ink)/.45)]">
        <span aria-hidden="true" className="mx-auto mb-3 block h-2.5 w-14 rounded-full bg-ink/15" />
        <motion.div initial={{ clipPath: "inset(100% 0 0 0)" }} whileInView={{ clipPath: "inset(0% 0 0 0)" }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-block">
          {ok
            ? <motion.img src={siteConfig.photoUrl} alt={`Portrait of ${siteConfig.name}`} style={{ y, scale: 1.12 }} className="absolute inset-0 h-full w-full object-cover" />
            : <div className="grid h-full place-items-center text-center text-white"><div><p className="font-display text-6xl font-light">SBC</p><p className="mt-2 text-xs text-white/60">Portrait goes here</p></div></div>}
        </motion.div>
        <p className="mt-3 font-display text-sm font-bold tracking-wide">{siteConfig.name.toUpperCase()}</p>
        <p className="text-xs text-mute">B.Tech ECE · {siteConfig.college} · 2nd year</p>
        <div className="-mx-4 -mb-4 mt-3 flex items-center justify-between rounded-b-2xl bg-burgblock px-4 py-2 text-[10px] text-white"><span aria-hidden="true" className="h-4 w-24 bg-[repeating-linear-gradient(90deg,#fff_0_2px,transparent_2px_4px,#fff_4px_5px,transparent_5px_8px)]" /><span>2026–27</span></div>
      </motion.div>
    </div>
  );
}

function Timeline() {
  const [i, setI] = useState(0);
  const s = steps[i];
  return (
    <div className="mt-20 grid gap-8 md:grid-cols-[320px_1fr]">
      <ol className="relative" aria-label="Education and learning journey">
        <span aria-hidden="true" className="absolute left-[11px] top-3 h-[calc(100%-1.5rem)] w-px bg-line" />
        <motion.span aria-hidden="true" className="absolute left-[11px] top-3 w-px origin-top bg-burgundy" animate={{ height: `${(i / (steps.length - 1)) * 100}%` }} style={{ maxHeight: "calc(100% - 1.5rem)" }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />
        {steps.map((st, n) => (
          <li key={st.title}>
            <button type="button" onClick={() => setI(n)} aria-current={n === i} data-cursor-label="Open" className="group relative flex w-full items-start gap-4 py-3 text-left">
              <span className={`relative z-10 mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 bg-paper transition-colors duration-300 ${n <= i ? "border-burgundy" : "border-line"}`}>
                <span className={`h-2 w-2 rounded-full transition ${n === i ? "scale-100 bg-burgundy" : "scale-0 bg-burgundy"}`} />
                {n === i && <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-burgundy/30 motion-reduce:hidden" />}
              </span>
              <span><span className={`block text-sm transition-colors ${n === i ? "font-medium text-ink" : "text-ink/65 group-hover:text-ink"}`}>{st.title}</span><span className="text-xs text-mute">{st.year}</span></span>
            </button>
          </li>
        ))}
      </ol>
      <div className="surface min-h-[220px] p-7" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
            <p className="text-sm text-burgundy">{s.year}</p>
            <h3 className="mt-1 font-display text-2xl font-medium">{s.title}</h3>
            <p className="mt-3 max-w-xl text-ink/75">{s.summary}</p>
            <ul className="mt-4 space-y-1.5 text-sm text-ink/80">{s.details.map((d) => <li key={d} className="flex gap-2"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy" />{d}</li>)}</ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="shell pt-28 sm:pt-36">
      <SectionTitle no="01" title="ABOUT ME" note="Who I am and how I work." />
      <div className="mt-6 grid items-start gap-12 md:grid-cols-[320px_1fr] md:gap-20">
        <IdCard />
        <Reveal className="md:pt-24">
          <p className="font-display text-[clamp(1.5rem,3vw,2.3rem)] font-light leading-[1.2]">I'm a B.Tech Electronics and Communication Engineering student interested in embedded systems, electronics, IoT and practical hardware development.</p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div><h3 className="text-sm font-medium">Education</h3><p className="mt-2 text-sm leading-6 text-ink/75">B.Tech, Electronics &amp; Communication Engineering<br />{siteConfig.college} · 2nd year</p></div>
            <div><h3 className="text-sm font-medium">How I learn and build</h3><p className="mt-2 text-sm leading-6 text-ink/75">Simulate first, prototype second, and be honest about what works today and what is still planned.</p></div>
          </div>
          <h3 className="mt-8 text-sm font-medium">Technical interests</h3>
          <div className="mt-3 flex flex-wrap gap-2">{interests.map((t) => <Chip key={t}>{t}</Chip>)}</div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Magnetic><a href={siteConfig.resumeUrl} download className="pill-solid" data-cursor-label="Download"><Download size={14} /> Download resume</a></Magnetic>
            <Magnetic><Link to="/#contact" className="pill">Contact me</Link></Magnetic>
          </div>
        </Reveal>
      </div>
      <Timeline />
    </section>
  );
}

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Code2, CircuitBoard, Cpu, Globe, Github, Instagram, Linkedin, Mail, Wifi } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { has } from "../lib/assets";
import Hero from "../components/Hero";
import ProjectCard from "../components/ProjectCard";
import ContactForm from "../components/ContactForm";
import { Chip, Counter, Reveal, RevealText, ScrollFill, SectionHead } from "../components/ui";
import Magnetic from "../components/Magnetic";
import { useState } from "react";
import { siteConfig } from "../config/site";
import { projects } from "../data/projects";
import { journeySteps } from "../data/journey";
import { education, training } from "../data/experience";
import { achievements } from "../data/achievements";
gsap.registerPlugin(ScrollTrigger);

const interests = ["Embedded Systems", "IoT", "Electronics", "PCB Design", "Software Development"];
const stats = [
  { n: 2, label: "Projects documented" },
  { n: 3, label: "Sensors in the health band" },
  { n: 5, label: "Fall-detection states" },
  { n: 3, label: "Simulation tools in use" },
];
const skillGroups = [
  { icon: Code2, title: "Programming", items: ["C", "Python", "Embedded C"] },
  { icon: Cpu, title: "Boards", items: ["ESP32", "Arduino", "Microcontrollers"] },
  { icon: Wifi, title: "IoT", items: ["IoT systems", "Sensor integration"] },
  { icon: CircuitBoard, title: "Electronics", items: ["KiCad & PCB design", "MATLAB & electronics"] },
  { icon: Globe, title: "Web", items: ["HTML", "CSS", "JavaScript"] },
];

function ProfilePhoto() {
  const [ok, setOk] = useState(false);
  const box = useRef(null);
  useEffect(() => { const i = new Image(); i.onload = () => setOk(true); if (has(siteConfig.photoUrl)) i.src = siteConfig.photoUrl; }, []);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => { gsap.fromTo(".ph", { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: box.current, start: "top bottom", end: "bottom top", scrub: true } }); }, box);
    return () => ctx.revert();
  }, [ok]);
  return (
    <div ref={box} className="relative mx-auto w-full max-w-[420px]">
      <motion.div aria-hidden="true" className="absolute -inset-10 rounded-full bg-coral/25 blur-3xl" animate={{ opacity: [0.35, 0.7, 0.35], scale: [0.95, 1.05, 0.95] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} className="relative">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[36px_120px_36px_120px] border border-coral/60 bg-card shadow-[0_0_60px_-12px_rgba(240,100,63,0.55)]">
        <motion.div initial={{ clipPath: "inset(100% 0 0 0)" }} whileInView={{ clipPath: "inset(0% 0 0 0)" }} viewport={{ once: true }} transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
          {ok ? <img src={siteConfig.photoUrl} alt={`Portrait of ${siteConfig.name}`} className="ph absolute -inset-y-[7%] inset-x-0 h-[114%] w-full object-cover" />
            : <div className="grid h-full place-items-center bg-gradient-to-br from-raised to-card text-center"><div><p className="font-display text-7xl font-light text-coral">SBC</p><p className="label mt-3">portrait coming soon</p></div></div>}
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
        </motion.div>
        </div>
        <span aria-hidden="true" className="absolute -bottom-3 -right-3 h-24 w-24 border-b border-r border-coral/70" />
        <span aria-hidden="true" className="absolute -left-3 -top-3 h-24 w-24 border-l border-t border-coral/70" />
      </motion.div>
    </div>
  );
}

const info = [["Name", "Sri Balaji Chekka"], ["Course", "B.Tech Electronics & Communication Engineering"], ["College", siteConfig.college], ["Year", "2nd year"]];
function About() {
  return (
    <section id="about" className="shell overflow-x-clip">
      <SectionHead no="001" title="About me" statement="An ECE student turning ideas into hardware that senses, decides and responds." aside="A portrait, the essentials, and a few numbers from my projects so far." />
      <div className="mt-16 grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <ProfilePhoto />
        <div>
          <ScrollFill className="font-display text-[clamp(1.5rem,3.2vw,2.5rem)] font-light leading-[1.2]" text={`I build by simulating first, then prototyping, and I stay honest about what works today. My focus is embedded systems, IoT, electronics and hardware-software integration.`} />
          <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
            {info.map(([k, v], i) => (
              <motion.div key={k} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.7 }} whileHover={{ backgroundColor: "#222326" }} className="bg-card p-5"><p className="label">{k}</p><p className="mt-2 font-display text-lg leading-snug">{v}</p></motion.div>
            ))}
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.35, duration: 0.7 }} className="bg-card p-5 sm:col-span-2"><p className="label">interests</p><div className="mt-3 flex flex-wrap gap-2">{interests.map((i) => <Chip key={i}>{i}</Chip>)}</div></motion.div>
          </div>
        </div>
      </div>
      <div className="mt-14 grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`p-6 sm:p-8 ${i === 0 ? "bg-coral text-ink" : "bg-card"}`}>
            <p className="font-display text-5xl font-light sm:text-6xl"><Counter to={s.n} /></p>
            <p className={`mt-2 text-sm ${i === 0 ? "text-ink/70" : "text-mute"}`}>{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// Text bands that slide sideways as you scroll.
function Band() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".b1", { xPercent: 8 }, { xPercent: -28, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".b2", { xPercent: -30 }, { xPercent: 6, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  const row = (t, c) => <p className={`${c} whitespace-nowrap font-display text-[clamp(3.5rem,11vw,9rem)] font-light leading-[1.02] tracking-tight`}>{t}</p>;
  return (
    <div ref={ref} aria-hidden="true" className="mt-28 select-none overflow-hidden">
      {row("ESP32 — IoT — PCB design — sensors — embedded C — ", "b1 text-bone/10")}
      {row("KiCad — Arduino — Wokwi — Tinkercad — MATLAB — ", "b2 text-coral/30")}
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="shell">
      <SectionHead no="002" title="Skills" statement="The tools I work with, grouped by what they help me build." aside="No percentage bars. Just the things I actually use." />
      <div className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map(({ icon: Icon, title, items }, i) => (
          <motion.div key={title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: (i % 3) * 0.08 }} className="group relative sm:min-h-[240px] overflow-hidden bg-card p-7 transition duration-500 hover:bg-coral hover:text-ink">
            <span aria-hidden="true" className="dots absolute -right-6 -top-6 h-32 w-32 text-coral/40 transition group-hover:text-ink/30" />
            <motion.span className="relative inline-block" whileHover={{ rotate: [0, -12, 10, 0], scale: 1.18 }} transition={{ duration: 0.6 }}><Icon size={26} strokeWidth={1.3} className="text-coral transition group-hover:text-ink" /></motion.span>
            <p className="label relative mt-8 transition group-hover:!text-ink/60">0{i + 1}</p>
            <h3 className="relative font-display text-2xl">{title}</h3>
            <ul className="relative mt-4 space-y-1.5 text-sm text-bone/80 transition group-hover:text-ink">{items.map((it) => <li key={it} className="flex items-center gap-2"><span aria-hidden="true" className="h-1 w-1 bg-coral transition group-hover:bg-ink" />{it}</li>)}</ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="shell">
      <SectionHead no="003" title="Featured projects" statement="Two IoT projects, documented with the hardware, the logic and an honest status." aside="Each card opens a full project page." />
      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
      </div>
      <Reveal className="mt-6 border border-dashed border-line p-8 text-center"><p className="font-display text-xl text-bone/60">More projects will be added here.</p></Reveal>
    </section>
  );
}

function Experience() {
  const line = useRef(null), wrap = useRef(null);
  const items = [...education.map((e) => ({ k: e.when, t: e.title, p: e.place, d: e.text })), ...training.map((e) => ({ k: e.when, t: e.title, p: e.place, d: e.text })), ...journeySteps.map((j) => ({ k: j.year, t: j.title, p: "Learning journey", d: j.summary }))];
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(line.current, { scaleY: 0 }, { scaleY: 1, ease: "none", transformOrigin: "top", scrollTrigger: { trigger: wrap.current, start: "top 70%", end: "bottom 60%", scrub: true } });
    }, wrap);
    return () => ctx.revert();
  }, []);
  return (
    <section id="experience" className="shell">
      <SectionHead no="004" title="Experience & education" statement="Where I study, and how my learning has grown step by step." aside="Add workshops and certifications in data/experience.js." />
      <div ref={wrap} className="relative mt-16 overflow-x-clip pl-8 sm:pl-14">
        <span aria-hidden="true" className="absolute left-[7px] top-0 h-full w-px bg-line sm:left-[15px]" />
        <span ref={line} aria-hidden="true" className="absolute left-[7px] top-0 h-full w-px bg-coral sm:left-[15px]" />
        {items.map((it, i) => (
          <motion.div key={it.t} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.8 }} className="relative pb-12">
            <span aria-hidden="true" className="absolute -left-[33px] top-2 h-4 w-4 rounded-full border-2 border-coral bg-ink shadow-[0_0_16px_3px_rgba(240,100,63,0.65)] sm:-left-[57px]" />
            <p className="label !text-coral">{it.k}</p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl">{it.t}</h3>
            <p className="mt-1 text-sm text-mute">{it.p}</p>
            <p className="mt-3 max-w-2xl text-bone/75">{it.d}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="shell">
      <SectionHead no="005" title="Achievements" statement="Technical milestones and academic work I can point to." aside="Certifications will appear here as I earn them." />
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {achievements.map((a, i) => (
          <motion.article key={a.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.1 }} whileHover={{ y: -8 }} className="group relative min-h-[280px] overflow-hidden border border-line bg-card p-7 transition-colors duration-500 hover:bg-coral hover:text-ink">
            <p className="label transition group-hover:!text-ink/60">{a.tag}</p>
            <span aria-hidden="true" className="absolute right-5 top-4 font-display text-6xl font-light text-bone/10 transition group-hover:text-ink/20">0{i + 1}</span>
            <h3 className="mt-16 font-display text-2xl leading-tight">{a.title}</h3>
            <p className="mt-3 text-sm leading-6 text-mute transition group-hover:text-ink/80">{a.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const links = [[siteConfig.linkedin, Linkedin, "LinkedIn"], [siteConfig.github, Github, "GitHub"], [siteConfig.instagram, Instagram, "Instagram"], [`mailto:${siteConfig.email}`, Mail, siteConfig.email]].filter(([h]) => h);
  return (
    <section id="contact" className="shell">
      <SectionHead no="006" title="Contact" statement="Have an idea, a project or a question? Let's build something intelligent." aside="I usually reply within a day or two." />
      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-[clamp(2.4rem,6vw,5rem)] font-light leading-[0.98] tracking-tight"><RevealText text="Let's build" /><br /><RevealText text="something" className="text-coral" delay={0.1} /> <RevealText text="intelligent." delay={0.2} /></h3>
          <ul className="mt-10 space-y-3">{links.map(([h, I, l]) => <li key={l}><a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group inline-flex items-center gap-4 transition hover:text-coral"><span className="grid h-11 w-11 place-items-center border border-line transition group-hover:border-coral group-hover:bg-coral group-hover:text-ink"><I size={17} /></span>{l}</a></li>)}</ul>
        </div>
        <Reveal className="cell p-6 sm:p-9"><ContactForm /></Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (<><Hero /><About /><Band /><Skills /><Projects /><Experience /><Achievements /><Contact /></>);
}

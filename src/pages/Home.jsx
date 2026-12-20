import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Copy, Download, Github, Instagram, Linkedin, Mail } from "lucide-react";
import Intro from "../components/Intro";
import About from "../components/About";
import Skills from "../components/Skills";
import Workspace from "../components/Workspace";
import ProjectCard from "../components/ProjectCard";
import ContactForm from "../components/ContactForm";
import CleanImage from "../components/CleanImage";
import Magnetic from "../components/Magnetic";
import { Reveal, RevealText, SectionTitle } from "../components/ui";
import { siteConfig } from "../config/site";
import { projects } from "../data/projects";
import { useToast } from "../lib/toast";
import { copyText } from "../lib/copy";

// Add { title, image, caption } items here to show an optional "creative technology" gallery (3.2).
const creativeWorks = [];

function Works({ cat, setCat, cats }) {
  const shown = useMemo(() => projects.filter((p) => cat === "All" || p.category === cat), [cat]);
  const visuals = useMemo(() => shown.flatMap((p) => (p.visuals || []).filter((v) => v.image).map((v) => ({ ...v, project: p }))), [shown]);
  return (
    <section id="projects" className="shell pt-28 sm:pt-36">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-end gap-5"><span className="font-display text-[clamp(3rem,7vw,4.5rem)] font-light leading-[0.85]">3.0</span><h2 className="pb-1 font-display text-lg font-medium tracking-[0.2em] sm:text-xl">ALL WORKS</h2></div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {cats.map((c) => <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full border px-3.5 py-1.5 text-sm transition ${cat === c ? "border-ink bg-ink text-paper" : "border-ink/25 hover:border-burgundy hover:text-burgundy"}`}>{c}</button>)}
        </div>
      </div>
      <motion.div layout className="mt-10 grid gap-8 md:grid-cols-2">
        <AnimatePresence mode="popLayout">{shown.map((p, i) => <ProjectCard key={p.slug} project={p} index={projects.indexOf(p)} />)}</AnimatePresence>
      </motion.div>

      <div className="pt-24">
        <div className="flex items-end gap-5"><span className="font-display text-[clamp(3rem,7vw,4.5rem)] font-light leading-[0.85]">3.1</span><h2 className="pb-1 font-display text-lg font-medium tracking-[0.2em] sm:text-xl">EMBEDDED SYSTEMS &amp; IOT</h2></div>
        <p className="mt-3 max-w-xl text-sm text-mute">Block diagrams, wiring, state machines and dashboards from the projects above. Each opens its project.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visuals.map((v, i) => (
            <Reveal key={v.image} delay={(i % 3) * 0.07}>
              <Link to={`/projects/${v.project.slug}`} data-cursor-label="Open" className="group block overflow-hidden rounded-2xl border border-line bg-card transition duration-500 hover:-translate-y-1.5 hover:border-burgundy hover:shadow-[0_20px_50px_-28px_rgb(var(--burg)/.6)]">
                <div className="relative aspect-[16/10] overflow-hidden bg-block">
                  <div className="absolute inset-0 transition duration-700 group-hover:scale-105"><CleanImage src={v.image} alt={`${v.title}: ${v.caption}`} generated={v.generated} /></div>
                  <span aria-hidden="true" className="absolute inset-0 bg-burgblock/45 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0 dark:mix-blend-soft-light" />
                  <span className="absolute bottom-2 left-3 font-display text-4xl font-medium leading-none text-white">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="p-4"><p className="font-display text-base font-medium">{v.title}</p><p className="mt-1 text-xs leading-5 text-ink/65">{v.caption}</p></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
      {creativeWorks.length > 0 && <div className="pt-24"><SectionTitle no="3.2" title="CREATIVE TECHNOLOGY" /></div>}
    </section>
  );
}

function Contact() {
  const toast = useToast();
  const copy = async () => { const ok = await copyText(siteConfig.email); toast(ok ? "Email copied!" : "Could not copy. Select the address manually.", ok ? "ok" : "err"); };
  const links = [[siteConfig.linkedin, Linkedin, "LinkedIn"], [siteConfig.github, Github, "GitHub"], [siteConfig.instagram, Instagram, "Instagram"]].filter(([h]) => h);
  return (
    <section id="contact" className="relative shell overflow-x-clip pt-28 sm:pt-40">
      {[[3, 28, 9], [88, 18, 7], [92, 62, 10], [1, 74, 6]].map(([l, t, w], i) => (
        <motion.span key={i} aria-hidden="true" className="absolute aspect-square rounded-full bg-sky/60" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%` }} animate={{ y: [0, -16, 0] }} transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }} />
      ))}
      <div className="relative">
        <SectionTitle no="04" title="LET'S TALK" />
        <h3 className="mx-auto mt-12 max-w-4xl text-center font-display text-[clamp(2.6rem,7.5vw,5.6rem)] font-medium leading-[1] tracking-tight"><RevealText text="Let's Build" /> <RevealText text="Something Together." className="text-burgundy" delay={0.15} /></h3>
        <Reveal className="mx-auto mt-5 max-w-lg text-center text-ink/70" delay={0.2}><p>Have an interesting project or collaboration in mind? Let's connect and build something meaningful.</p></Reveal>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Magnetic><button type="button" onClick={copy} className="pill-solid" data-cursor-label="Copy"><Mail size={14} /> {siteConfig.email} <Copy size={13} /></button></Magnetic>
          <Magnetic><a href={siteConfig.resumeUrl} download className="pill"><Download size={14} /> Resume</a></Magnetic>
          {links.map(([h, I, l]) => <Magnetic key={l}><a href={h} target="_blank" rel="noreferrer" className="pill"><I size={14} /> {l}</a></Magnetic>)}
        </div>
        <Reveal className="surface mx-auto mt-14 max-w-2xl p-6 sm:p-10"><ContactForm /></Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  const [cat, setCat] = useState("All");
  const cats = useMemo(() => ["All", ...new Set(projects.map((p) => p.category))], []);
  return (
    <>
      <Intro />
      <About />
      <Skills />
      <section id="workspace" className="shell pt-28 sm:pt-40">
        <SectionTitle no="03" title="MY WORKSPACE" note="Point at the numbered objects on my desk to take a peek." />
        <div className="mt-10"><Workspace cats={cats} cat={cat} setCat={setCat} /></div>
      </section>
      <Works cat={cat} setCat={setCat} cats={cats} />
      <Contact />
    </>
  );
}

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import Intro from "../components/Intro";
import Workspace from "../components/Workspace";
import ProjectCard from "../components/ProjectCard";
import ContactForm from "../components/ContactForm";
import { Chip, Num, Reveal } from "../components/ui";
import { siteConfig } from "../config/site";
import { projects } from "../data/projects";
import { journeySteps } from "../data/journey";

const interests = ["Embedded Systems", "Internet of Things", "ESP32 Development", "Circuit Design", "PCB Design", "Hardware Prototyping"];
const toolGroups = [
  ["Boards", ["ESP32", "Arduino"]],
  ["Design & simulation", ["KiCad", "Wokwi", "Tinkercad"]],
  ["Concepts", ["IoT", "Embedded Systems", "Sensor interfacing"]],
];
const strip = ["ESP32", "KiCad", "Wokwi", "Tinkercad", "IoT", "Embedded Systems", "Arduino"];

// Add { title, image, caption, ... } objects here to show the optional 2.2 section.
const creativeWorks = [];

function IdCard() {
  return (
    <div className="relative mx-auto w-[260px] pt-4">
      <div aria-hidden="true" className="absolute left-1/2 top-[-90px] h-28 w-4 -translate-x-1/2 bg-burgundy" />
      <motion.div initial={{ rotate: -4, y: -30, opacity: 0 }} whileInView={{ rotate: 2, y: 0, opacity: 1 }} viewport={{ once: true }} whileHover={{ rotate: 0, y: -6 }}
        transition={{ type: "spring", stiffness: 80, damping: 12 }} className="relative origin-top bg-white p-4 shadow-[0_20px_50px_-20px_rgba(23,35,61,0.5)]">
        <span aria-hidden="true" className="mx-auto mb-3 block h-2.5 w-14 rounded-full bg-navy/15" />
        <div className="grid aspect-[4/5] place-items-center overflow-hidden bg-navy font-display text-6xl text-white">
          {siteConfig.photoUrl ? <img src={siteConfig.photoUrl} alt={siteConfig.name} className="h-full w-full object-cover" /> : <span aria-hidden="true">SBC</span>}
        </div>
        <p className="mt-3 font-display text-sm font-bold uppercase tracking-wide">{siteConfig.name}</p>
        <p className="font-mono text-[11px] text-navy/60">B.Tech ECE · 2nd year</p>
        <div className="-mx-4 -mb-4 mt-3 flex items-center justify-between bg-burgundy px-4 py-2 font-mono text-[10px] text-white">
          <span aria-hidden="true" className="h-4 w-24 bg-[repeating-linear-gradient(90deg,#fff_0_2px,transparent_2px_4px,#fff_4px_5px,transparent_5px_8px)]" />
          <span>2026–27</span>
        </div>
      </motion.div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="shell pt-24 sm:pt-32">
      <Num n="01" title="About me" sub="a little about myself" />
      <div className="mt-14 grid gap-14 md:grid-cols-[300px_1fr] md:gap-20">
        <div className="pt-24"><IdCard /></div>
        <Reveal>
          <p className="label">hi there!</p>
          <p className="mt-3 font-display text-2xl leading-snug sm:text-3xl">
            I am a B.Tech 2nd Year Electronics and Communication Engineering student interested in embedded systems, electronics, IoT, and hardware-software integration.
          </p>
          <p className="mt-5 max-w-2xl leading-7 text-navy/70">
            My learning currently focuses on microcontroller basics, ESP32 experiments, sensor interfacing, circuit simulation and PCB design. I use KiCad, Wokwi and Tinkercad to move from an idea to something testable, and I aspire to grow as an electronics engineer and IoT developer.
          </p>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div><p className="label">education</p><p className="mt-2 text-sm leading-6">B.Tech, Electronics and Communication Engineering<br /><span className="text-navy/55">2nd year</span></p></div>
            <div><p className="label">philosophy</p><p className="mt-2 text-sm leading-6">Learn it, simulate it, then build it. Be clear about what works today and what is still planned.</p></div>
          </div>

          <p className="label mt-10">technical interests</p>
          <div className="mt-3 flex flex-wrap gap-2">{interests.map((i) => <Chip key={i}>{i}</Chip>)}</div>

          <p className="label mt-10">tools</p>
          <div className="mt-3 grid gap-5 sm:grid-cols-3">
            {toolGroups.map(([g, items]) => (
              <div key={g} className="border-t border-navy/25 pt-3">
                <p className="text-xs text-navy/55">{g}</p>
                <ul className="mt-2 space-y-1 text-sm">{items.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </div>

          <p className="label mt-10">learning journey</p>
          <ol className="mt-3 border-t border-navy/25">
            {journeySteps.map((s, i) => (
              <li key={s.title} className="border-b border-navy/15">
                <details className="group py-3">
                  <summary className="flex cursor-pointer list-none items-baseline gap-4 [&::-webkit-details-marker]:hidden">
                    <span className="font-mono text-xs text-burgundy">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 text-sm font-medium">{s.title}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-navy/45">{s.year}</span>
                    <span aria-hidden="true" className="transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 pl-9 text-sm leading-6 text-navy/65">{s.summary}</p>
                </details>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={siteConfig.resumeUrl} download className="pill-solid"><Download size={14} /> Download CV</a>
            <Link to="/#contact" className="pill">Contact me</Link>
            {[[siteConfig.linkedin, Linkedin, "LinkedIn"], [siteConfig.github, Github, "GitHub"], [`mailto:${siteConfig.email}`, Mail, "Email"]].map(([h, I, l]) => (
              <a key={l} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={l} className="grid h-10 w-10 place-items-center rounded-full border border-navy/25 transition hover:bg-navy hover:text-white"><I size={16} /></a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function WorkspaceSection() {
  return (
    <section id="workspace" className="pt-28 sm:pt-36">
      <div className="shell">
        <Num n="02" title="my workspace" sub="the desk" />
        <Reveal className="mt-10">
          <h3 className="font-display text-3xl font-bold sm:text-4xl">I build for people.</h3>
          <p className="mt-2 text-sm text-navy/65">● point at the things on my desk to take a peek</p>
        </Reveal>
        <div className="mt-8"><Workspace /></div>
      </div>
      <div className="mt-14 overflow-hidden border-y border-navy/15 py-4" aria-label="Skills and technologies">
        <div className="mq flex w-max items-center gap-10 font-display text-xl">
          {[...strip, ...strip].map((t, i) => <span key={i} className="flex items-center gap-10 whitespace-nowrap">{t}<span aria-hidden="true" className="h-2 w-2 bg-burgundy" /></span>)}
        </div>
      </div>
    </section>
  );
}

function Works() {
  return (
    <section id="works" className="shell pt-28 sm:pt-36">
      <Num n="2.0" title="all works" sub="a selection of my projects" />
      <div className="mt-14 grid gap-10 sm:grid-cols-2">
        {projects.map((p, i) => <div key={p.slug} className={i % 2 ? "sm:mt-16" : ""}><ProjectCard project={p} index={i} /></div>)}
      </div>

      <div id="embedded" className="pt-28 sm:pt-32">
        <Num n="2.1" title="embedded systems & iot" sub="circuit diagrams, dashboards and prototypes" />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.flatMap((p) => (p.visuals || []).filter((v) => v.image).map((v) => ({ ...v, project: p }))).map((v, i) => (
            <Reveal key={v.image} delay={(i % 3) * 0.08}>
              <Link to={`/projects/${v.project.slug}`} className="group block bg-white shadow-[0_10px_40px_-18px_rgba(23,35,61,0.35)] transition hover:-translate-y-1">
                <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                  <img src={v.image} alt={`${v.title}: ${v.caption}`} loading="lazy" className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                  <span aria-hidden="true" className="absolute inset-0 bg-burgundy/50 mix-blend-screen transition duration-700 group-hover:opacity-0" />
                  <span className="absolute bottom-2 left-3 font-display text-5xl font-medium leading-none text-white">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="border-b-4 border-mustard p-4">
                  <p className="font-display text-sm font-bold uppercase tracking-[0.1em]">{v.title}</p>
                  <p className="mt-1 text-xs leading-5 text-navy/65">{v.caption}</p>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-burgundy">{v.project.title}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      {creativeWorks.length > 0 && (
        <div className="pt-28">
          <Num n="2.2" title="graphics & creative technology" sub="pcb layouts, diagrams and experiments" />
          {/* render creativeWorks here once you have real items */}
        </div>
      )}
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden pt-28 sm:pt-36">
      {[[6, 18, 10], [86, 12, 8], [92, 62, 11], [2, 70, 7]].map(([l, t, w], i) => (
        <motion.span key={i} aria-hidden="true" className="absolute aspect-square rounded-full bg-sky" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, opacity: 0.55 }}
          animate={{ y: [0, -16, 0] }} transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }} />
      ))}
      <div className="shell relative">
        <Num n="03" title="let's talk" sub="say hello" />
        <Reveal className="mt-10 text-center">
          <h3 className="font-display text-[clamp(3.2rem,13vw,10rem)] font-bold leading-[0.9] tracking-tight">
            let's <span className="text-burgundy">talk</span>
          </h3>
          <p className="mx-auto mt-6 max-w-lg text-navy/70">Have an interesting project or collaboration in mind? Let's connect and build something meaningful.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${siteConfig.email}`} className="pill-solid"><Mail size={14} /> {siteConfig.email}</a>
            <a href={siteConfig.github} target="_blank" rel="noreferrer" className="pill"><Github size={14} /> GitHub</a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="pill"><Linkedin size={14} /> LinkedIn</a>
          </div>
        </Reveal>
        <Reveal className="mx-auto mt-16 max-w-xl bg-white/90 p-6 shadow-[0_10px_40px_-18px_rgba(23,35,61,0.35)] sm:p-10"><ContactForm /></Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Intro />
      <About />
      <WorkspaceSection />
      <Works />
      <Contact />
    </>
  );
}

import { ArrowUp, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { navItems, siteConfig } from "../config/site";
import Magnetic from "./Magnetic";

export default function Footer() {
  const social = [[siteConfig.linkedin, Linkedin, "LinkedIn"], [siteConfig.github, Github, "GitHub"], [siteConfig.instagram, Instagram, "Instagram"], [`mailto:${siteConfig.email}`, Mail, "Email"]].filter(([h]) => h);
  const top = () => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }));
  return (
    <footer className="relative mt-32 border-t border-line">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl font-medium">{siteConfig.name}</p>
          <p className="mt-2 max-w-xs text-sm text-mute">B.Tech ECE student at {siteConfig.college}, building embedded systems and IoT projects.</p>
        </div>
        <nav aria-label="Footer"><p className="mb-3 text-sm font-medium">Explore</p><ul className="space-y-1.5 text-sm">{navItems.map((n) => <li key={n.id}><Link to={n.id === "home" ? "/" : `/#${n.id}`} className="text-ink/75 transition hover:text-burgundy">{n.label}</Link></li>)}</ul></nav>
        <div>
          <p className="mb-3 text-sm font-medium">Find me</p>
          <div className="flex flex-wrap gap-2">{social.map(([h, I, l]) => <a key={l} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={l} className="group grid h-11 w-11 place-items-center rounded-full border border-ink/25 transition hover:-translate-y-1 hover:border-burgundy hover:bg-burgundy hover:text-paper"><I size={17} className="transition group-hover:scale-110" /></a>)}</div>
          <Magnetic className="mt-6"><button type="button" onClick={top} className="pill">Back to top <ArrowUp size={14} /></button></Magnetic>
        </div>
      </div>
      {/* closing element: a trace that draws itself, with a signal pulse */}
      <div className="shell" aria-hidden="true">
        <svg viewBox="0 0 1000 40" className="h-10 w-full text-burgundy" preserveAspectRatio="none">
          <motion.path d="M0 20H300l20-14h60l20 14h150l20 14h60l20-14H1000" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.2, ease: "easeInOut" }} />
          <circle r="4" fill="currentColor"><animateMotion dur="6s" repeatCount="indefinite" path="M0 20H300l20-14h60l20 14h150l20 14h60l20-14H1000" /></circle>
        </svg>
      </div>
      <div className="shell flex flex-wrap justify-between gap-2 py-6 text-xs text-mute"><span>© {new Date().getFullYear()} {siteConfig.name}</span><span>End of circuit. Thanks for visiting.</span></div>
    </footer>
  );
}

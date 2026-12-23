import { ArrowUp, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { navItems, siteConfig } from "../config/site";
import Magnetic from "./Magnetic";

export default function Footer() {
  const social = [[siteConfig.linkedin, Linkedin, "LinkedIn"], [siteConfig.github, Github, "GitHub"], [siteConfig.instagram, Instagram, "Instagram"], [`mailto:${siteConfig.email}`, Mail, "Email"]].filter(([h]) => h);
  const band = Array.from({ length: 8 }, (_, i) => <span key={i} className="px-8">sri—balaji™ <span className="text-ink/45">embedded systems, built to sense and respond.</span></span>);
  return (
    <footer className="relative z-10 mt-32 border-t border-line">
      <div className="overflow-hidden bg-coral py-5 text-ink" aria-hidden="true">
        <div className="mq flex w-max whitespace-nowrap font-display text-[clamp(2rem,5vw,4rem)] font-light tracking-tight">{band}{band}</div>
      </div>
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-[clamp(3.5rem,11vw,8rem)] font-light leading-[0.9] tracking-tight text-coral">sri—<br />balaji</p>
          <p className="mt-6 max-w-xs text-sm text-mute">B.Tech ECE student at {siteConfig.college}, building embedded systems and IoT projects.</p>
        </div>
        <nav aria-label="Footer navigation"><p className="label mb-4">navigate</p><ul className="space-y-2">{navItems.map((n) => <li key={n.id}><Link to={n.id === "home" ? "/" : `/#${n.id}`} className="transition hover:text-coral">{n.label}</Link></li>)}</ul></nav>
        <div>
          <p className="label mb-4">elsewhere</p>
          <div className="flex flex-wrap gap-3">{social.map(([h, I, l]) => <a key={l} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={l} className="grid h-11 w-11 place-items-center border border-line transition hover:border-coral hover:bg-coral hover:text-ink"><I size={17} /></a>)}</div>
          <Magnetic className="mt-8"><button type="button" onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))} className="pill">Back to top <ArrowUp size={14} /></button></Magnetic>
        </div>
      </div>
      <div className="shell flex justify-between border-t border-line py-5 text-xs text-mute"><span>© {new Date().getFullYear()} {siteConfig.name}</span><span>Designed &amp; built by me</span></div>
    </footer>
  );
}

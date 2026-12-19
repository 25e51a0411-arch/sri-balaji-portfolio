import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { navItems, siteConfig } from "../config/site";
import { ScrollProgress } from "./ui";

const hrefFor = (id) => `/#${id}`;

function useActiveSection() {
  const { pathname, hash } = useLocation();
  const [active, setActive] = useState("");
  useEffect(() => {
    if (pathname.startsWith("/projects/")) return setActive("works");
    setActive(hash.replace("#", ""));
    const els = navItems.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname, hash]);
  return active;
}

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" }));
    else window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}

function TopNav({ active }) {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => setOpen(false), [pathname, hash]);
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/85 backdrop-blur">
      <div className="shell flex h-14 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display text-sm font-medium tracking-tight" aria-label={`${siteConfig.name} home`}>
          <span className="grid h-6 w-6 place-items-center bg-navy text-[10px] text-white">S</span>
          {siteConfig.name}
        </Link>
        <nav className="hidden items-center gap-8 sm:flex" aria-label="Primary navigation">
          {navItems.map((n) => (
            <Link key={n.id} to={hrefFor(n.id)} className={`label !text-xs transition hover:!text-burgundy ${active === n.id ? "!text-burgundy underline underline-offset-8" : ""}`}>{n.label}</Link>
          ))}
        </nav>
        <button type="button" className="sm:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="mobile-navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-navigation" aria-label="Mobile navigation" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line bg-white sm:hidden">
            <div className="shell flex flex-col gap-1 py-4">
              {navItems.map((n) => (
                <Link key={n.id} to={hrefFor(n.id)} className="py-2 font-display text-3xl">{n.label}</Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  const social = [[siteConfig.linkedin, Linkedin, "LinkedIn"], [siteConfig.github, Github, "GitHub"], [`mailto:${siteConfig.email}`, Mail, "Email"]];
  return (
    <footer className="mt-24 border-t border-navy/20">
      <div className="shell flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-navy font-display text-sm" aria-hidden="true">SBC</span>
          <p className="label !normal-case !tracking-normal !text-sm">© {new Date().getFullYear()} {siteConfig.name} · B.Tech ECE</p>
        </div>
        <div className="flex items-center gap-3">
          {social.map(([href, Icon, label]) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-navy/25 transition hover:bg-navy hover:text-white"><Icon size={16} /></a>
          ))}
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="pill !py-2" aria-label="Back to top">Top <ArrowUp size={14} /></button>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const active = useActiveSection();
  const { pathname } = useLocation();
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <ScrollManager />
      <TopNav active={active} />
      <main>
        <motion.div key={pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Outlet />
        </motion.div>
      </main>
      <Footer />
    </MotionConfig>
  );
}

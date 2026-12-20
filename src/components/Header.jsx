import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, siteConfig } from "../config/site";
import ThemeToggle from "./ThemeToggle";

export default function Header({ active }) {
  const [open, setOpen] = useState(false), [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => { const f = () => setScrolled(scrollY > 24); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { document.documentElement.style.overflow = open ? "hidden" : ""; window.__lenis?.[open ? "stop" : "start"]?.(); }, [open]);
  const to = (id) => (id === "home" ? "/" : `/#${id}`);
  return (
    <header className={`fixed inset-x-0 top-0 z-[80] transition-[background-color,backdrop-filter,border-color] duration-500 ${scrolled || open ? "border-b border-line bg-paper/80 backdrop-blur-md" : "border-b border-transparent"}`}>
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link to="/" aria-label={`${siteConfig.name}, home`} className="flex items-center gap-2 font-display text-lg font-medium"><span className="grid h-8 w-8 place-items-center rounded-md bg-block text-xs text-white">SBC</span><span className="hidden sm:block">Sri Balaji</span></Link>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navItems.map((n) => (
            <Link key={n.id} to={to(n.id)} className="group relative py-2 text-sm text-ink/75 transition hover:text-ink" aria-current={active === n.id ? "true" : undefined}>
              {n.label}
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-burgundy transition-transform duration-300 group-hover:scale-x-100" />
              {active === n.id && <motion.span layoutId="navline" className="absolute inset-x-0 -bottom-px h-0.5 bg-burgundy" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="grid h-10 w-10 place-items-center rounded-full border border-ink/25">{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ height: 0 }} animate={{ height: "calc(100svh - 4rem)" }} exit={{ height: 0 }} transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }} className="overflow-hidden bg-paper md:hidden">
            <div className="shell flex h-full flex-col justify-center gap-2 pb-16">
              {navItems.map((n, i) => (
                <motion.div key={n.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.6 }}>
                  <Link to={to(n.id)} className={`block py-1 font-display text-5xl font-light ${active === n.id ? "text-burgundy" : ""}`}>{n.label}</Link>
                </motion.div>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

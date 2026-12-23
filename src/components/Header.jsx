import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { navItems, siteConfig } from "../config/site";

export default function Header({ active }) {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    window.__lenis?.[open ? "stop" : "start"]?.();
    const k = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [open]);
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[80] bg-ink/60 backdrop-blur-md">
        <div className="shell flex h-16 items-center justify-between gap-6">
          <Link to="/" className="font-display text-xl font-medium text-coral" aria-label={`${siteConfig.name} home`}>sbc<span className="text-bone">—</span>folio</Link>
          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {navItems.filter((n) => n.id !== "home").map((n) => (
              <Link key={n.id} to={`/#${n.id}`} className="group relative py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-bone/70 transition hover:text-coral">
                {n.label}
                <span aria-hidden="true" className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-coral transition-transform duration-300 group-hover:scale-x-100" />
                {active === n.id && <motion.span layoutId="navdot" className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-coral shadow-[0_0_10px_2px_rgba(240,100,63,.8)]" />}
              </Link>
            ))}
          </nav>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-menu" aria-label={open ? "Close menu" : "Open menu"} className="group flex h-11 min-w-11 items-center justify-end gap-3 font-mono text-[11px] uppercase tracking-widest lg:hidden">
            <span className="hidden sm:block">{open ? "close" : "menu"}</span>
            <span className="relative block h-3 w-6">
              <span className={`absolute left-0 h-[2px] bg-coral transition-all duration-300 ${open ? "top-1/2 w-6 rotate-45" : "top-0 w-6 group-hover:w-4"}`} />
              <span className={`absolute right-0 h-[2px] bg-coral transition-all duration-300 ${open ? "top-1/2 w-6 -rotate-45" : "bottom-0 w-4 group-hover:w-6"}`} />
            </span>
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.nav id="site-menu" aria-label="Site menu" className="fixed inset-0 z-[70] bg-ink"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 32px)" }} animate={{ clipPath: "circle(150% at calc(100% - 40px) 32px)" }} exit={{ clipPath: "circle(0% at calc(100% - 40px) 32px)" }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
            <div className="shell flex h-full flex-col gap-1 overflow-y-auto [justify-content:safe_center] pb-10 pt-20">
              {navItems.map((n, i) => (
                <motion.div key={n.id} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                  <Link to={n.id === "home" ? "/" : `/#${n.id}`} onClick={() => setOpen(false)} className={`group flex items-baseline gap-4 py-1 font-display text-[clamp(1.6rem,min(9vw,6.5svh),4.6rem)] leading-tight transition hover:pl-3 hover:text-coral ${active === n.id ? "text-coral" : ""}`}>
                    <span className="font-mono text-xs text-mute">00{i + 1}</span>{n.label}{active === n.id && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-coral" />}
                  </Link>
                </motion.div>
              ))}
              <p className="label mt-8">{siteConfig.email}</p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Lenis from "lenis";
import { ArrowUp } from "lucide-react";
import { navItems } from "../config/site";
import { ReadyContext } from "../lib/ready";
import { ThemeProvider } from "../lib/theme";
import { ToastProvider } from "../lib/toast";
import { ScrollProgress } from "./ui";
import Preloader from "./Preloader";
import Cursor from "./Cursor";
import Header from "./Header";
import Footer from "./Footer";

function useActive() {
  const { pathname, hash } = useLocation();
  const [a, setA] = useState("home");
  useEffect(() => {
    if (pathname.startsWith("/projects/")) return setA("projects");
    const els = [...navItems.map((n) => n.id), "workspace"].map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setA(e.target.id === "workspace" ? "projects" : e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname, hash]);
  return a;
}

function BackToTop() {
  const [v, setV] = useState(false);
  useEffect(() => { const f = () => setV(scrollY > 700); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return (
    <AnimatePresence>
      {v && <motion.button type="button" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))} aria-label="Back to top" data-cursor-label="Top"
        className="fixed bottom-6 right-6 z-[70] grid h-12 w-12 place-items-center rounded-full bg-ink text-paper shadow-lg transition hover:bg-burgundy"><ArrowUp size={18} /></motion.button>}
    </AnimatePresence>
  );
}

export default function Layout() {
  const [ready, setReady] = useState(false);
  const { pathname, hash } = useLocation();
  const active = useActive();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1 });
    window.__lenis = lenis;
    let raf; const tick = (t) => { lenis.raf(t); raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); window.__lenis = null; };
  }, []);

  useEffect(() => {
    const go = () => {
      const el = hash && document.getElementById(hash.slice(1));
      if (el) (window.__lenis ? window.__lenis.scrollTo(el, { offset: -64 }) : el.scrollIntoView({ behavior: "smooth" }));
      else (window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0));
    };
    const t = setTimeout(go, 80); return () => clearTimeout(t);
  }, [pathname, hash]);

  return (
    <ThemeProvider>
      <ToastProvider>
        <MotionConfig reducedMotion="user">
          <ReadyContext.Provider value={ready}>
            <a href="#main" className="fixed left-4 top-4 z-[700] -translate-y-20 rounded-md bg-ink px-4 py-2 text-sm text-paper transition focus:translate-y-0">Skip to content</a>
            <Preloader onDone={() => setReady(true)} />
            <ScrollProgress />
            <Cursor />
            <Header active={active} />
            <main id="main">
              <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}><Outlet /></motion.div>
              <motion.div key={`c${pathname}`} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[150] origin-top bg-burgblock" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} />
            </main>
            <Footer />
            <BackToTop />
          </ReadyContext.Provider>
        </MotionConfig>
      </ToastProvider>
    </ThemeProvider>
  );
}

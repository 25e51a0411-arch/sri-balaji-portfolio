import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MotionConfig, motion } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { navItems } from "../config/site";
import { ReadyContext } from "../lib/ready";
import { ScrollProgress } from "./ui";
import Preloader from "./Preloader";
import Ambient from "./Ambient";
import Cursor from "./Cursor";
import Header from "./Header";
import Footer from "./Footer";
gsap.registerPlugin(ScrollTrigger);

function useActive() {
  const { pathname, hash } = useLocation();
  const [a, setA] = useState("home");
  useEffect(() => {
    if (pathname.startsWith("/projects/")) return setA("projects");
    const els = navItems.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setA(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname, hash]);
  return a;
}

export default function Layout() {
  const [ready, setReady] = useState(false);
  const { pathname, hash, key } = useLocation();
  const active = useActive();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09 });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); window.__lenis = null; };
  }, []);

  useEffect(() => {
    const go = () => {
      const el = hash && document.getElementById(hash.slice(1));
      if (el) (window.__lenis ? window.__lenis.scrollTo(el, { offset: -20 }) : el.scrollIntoView({ behavior: "smooth" }));
      else (window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0));
      ScrollTrigger.refresh();
    };
    const t = setTimeout(go, 60);
    return () => clearTimeout(t);
  }, [pathname, hash, key]);

  return (
    <MotionConfig reducedMotion="user">
      <ReadyContext.Provider value={ready}>
        <Preloader onDone={() => setReady(true)} />
        <ScrollProgress />
        <Ambient />
        <Cursor />
        <a href="#content" className="skip">Skip to content</a>
        <Header active={active} />
        <main id="content" tabIndex={-1} className="relative z-10">
          <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}><Outlet /></motion.div>
          <motion.div key={`c${pathname}`} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[150] origin-top bg-coral" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }} />
        </main>
        <Footer />
      </ReadyContext.Provider>
    </MotionConfig>
  );
}

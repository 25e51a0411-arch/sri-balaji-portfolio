import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { achievements } from "../data/achievements";

const tabs = ["burgblock", "mustard", "sky"];
export default function AwardsScene({ open, onClose }) {
  const groups = useMemo(() => [...new Set(achievements.map((a) => a.group))].map((g) => ({ g, items: achievements.filter((a) => a.group === g) })), []);
  const [active, setActive] = useState(0), close = useRef(null);
  useEffect(() => {
    if (!open) return;
    close.current?.focus(); window.__lenis?.stop(); document.documentElement.style.overflow = "hidden";
    const k = (e) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    return () => { removeEventListener("keydown", k); window.__lenis?.start(); document.documentElement.style.overflow = ""; };
  }, [open, onClose]);
  const confetti = useMemo(() => Array.from({ length: 26 }, (_, i) => ({ x: (i * 37) % 100, d: (i % 7) * 0.35, r: (i * 53) % 360, c: ["burgblock", "mustard", "sky", "block"][i % 4] })), []);
  const cards = groups[active].items;
  return (
    <AnimatePresence>
      {open && (
        <motion.div role="dialog" aria-modal="true" aria-label="Achievements" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="fixed inset-0 z-[300] overflow-hidden bg-paper"><div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-sky/50 via-paper to-paper" />
          <button ref={close} type="button" onClick={onClose} className="pill absolute right-5 top-5 z-10 bg-card/70 backdrop-blur"><X size={14} /> Back to desk</button>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {confetti.map((c, i) => (
              <motion.span key={i} className="absolute h-3 w-1.5 rounded-sm" style={{ left: `${c.x}%`, top: "-4%", background: `rgb(var(--${c.c}))`, rotate: c.r }} animate={{ y: ["0vh", "70vh"], rotate: [c.r, c.r + 280], opacity: [0, 1, 0.8, 0] }} transition={{ duration: 5 + (i % 4), repeat: Infinity, delay: c.d, ease: "linear" }} />
            ))}
          </div>
          <div className="relative flex h-full flex-col items-center justify-between px-5 pb-8 pt-20">
            <div className="text-center">
              <h2 className="font-display text-3xl font-medium sm:text-4xl">Achievements</h2>
              <p className="mt-1 text-sm text-mute">Open a folder to see what's inside.</p>
            </div>
            <div className="relative flex h-[50vh] w-full max-w-3xl items-end justify-center">
              <motion.svg viewBox="0 0 120 160" aria-hidden="true" className="absolute left-1/2 top-0 h-[52%] -translate-x-1/2" animate={{ y: [0, -18, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
                <circle cx="60" cy="30" r="12" fill="rgb(var(--block))" /><path d="M60 44v44M60 56L36 22M60 56l24-34" stroke="rgb(var(--block))" strokeWidth="6" strokeLinecap="round" fill="none" />
                <path d="M60 80l-26 60h52z" fill="rgb(var(--burgblock))" /><path d="M46 140l-4 14M74 140l4 14" stroke="rgb(var(--block))" strokeWidth="6" strokeLinecap="round" />
                <path d="M26 6h20v10a10 10 0 0 1-20 0z M36 28v6M30 34h12" fill="rgb(var(--mustard))" stroke="rgb(var(--mustard))" strokeWidth="3" strokeLinejoin="round" />
              </motion.svg>
              <AnimatePresence mode="popLayout">
                {cards.map((a, i) => {
                  const n = cards.length, off = i - (n - 1) / 2;
                  return (
                    <motion.article key={`${active}-${a.title}`} initial={{ y: 140, opacity: 0, rotate: 0 }} animate={{ y: 0, opacity: 1, rotate: off * 6, x: off * 230 }} exit={{ y: 140, opacity: 0 }} transition={{ delay: i * 0.08, type: "spring", stiffness: 90, damping: 15 }} whileHover={{ y: -12, rotate: 0, zIndex: 20 }}
                      className="absolute bottom-2 w-[min(240px,70vw)] rounded-xl border border-line bg-card p-4 shadow-[0_16px_40px_-20px_rgb(var(--ink)/.5)]">
                      <p className="text-xs text-burgundy">{a.group}</p><h3 className="mt-1 font-display text-base font-medium leading-snug">{a.title}</h3><p className="mt-2 text-xs leading-5 text-ink/70">{a.text}</p>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
            <div className="w-full max-w-2xl rounded-2xl bg-block p-4 shadow-2xl">
              <div className="flex gap-3" role="tablist" aria-label="Achievement folders">
                {groups.map((f, i) => (
                  <button key={f.g} type="button" role="tab" aria-selected={active === i} onClick={() => setActive(i)} className="relative flex-1 text-left">
                    <motion.span animate={{ y: active === i ? -10 : 0 }} className="relative block rounded-lg bg-card px-4 pb-3 pt-5 text-ink">
                      <span aria-hidden="true" className="absolute -top-2 left-3 h-3 w-14 rounded-t-md" style={{ background: `rgb(var(--${tabs[i % 3]}))` }} />
                      <span className="block text-sm font-medium">{f.g}</span><span className="text-xs text-mute">{f.items.length} {f.items.length === 1 ? "item" : "items"}</span>
                    </motion.span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

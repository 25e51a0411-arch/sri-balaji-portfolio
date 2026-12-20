import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CleanImage from "./CleanImage";

// Real photos (public/projects/photos/) come first, then diagrams and screenshots.
export default function ProjectGallery({ project }) {
  const [photos, setPhotos] = useState([]), [i, setI] = useState(0), [dir, setDir] = useState(1), box = useRef(null);
  useEffect(() => {
    let live = true;
    Promise.all((project.photos || []).map((p) => new Promise((res) => { const im = new Image(); im.onload = () => res({ src: `/projects/photos/${p.file}`, title: p.title, caption: p.caption, photo: true }); im.onerror = () => res(null); im.src = `/projects/photos/${p.file}`; }))).then((r) => live && setPhotos(r.filter(Boolean)));
    return () => { live = false; };
  }, [project]);
  const slides = useMemo(() => [...photos, ...(project.visuals || []).filter((v) => v.image).map((v) => ({ src: v.image, title: v.title, caption: v.caption, generated: v.generated }))], [photos, project]);
  useEffect(() => setI(0), [project.slug]);
  const go = (n) => { setDir(n); setI((v) => (v + n + slides.length) % slides.length); };
  if (!slides.length) return null;
  const s = slides[Math.min(i, slides.length - 1)];
  return (
    <div>
      <div ref={box} tabIndex={0} role="group" aria-roledescription="carousel" aria-label={`${project.title} gallery`} onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-block">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div key={s.src} custom={dir} initial={{ opacity: 0, x: dir * 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -40 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0 grid place-items-center">
            {s.photo ? <img src={s.src} alt={`${s.title}: ${s.caption}`} className="absolute inset-0 h-full w-full object-cover" /> : <div className="w-full"><CleanImage src={s.src} alt={`${s.title}: ${s.caption}`} generated={s.generated} natural /></div>}
          </motion.div>
        </AnimatePresence>
        {slides.length > 1 && <>
          <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-ink transition hover:bg-burgundy hover:text-paper"><ChevronLeft size={18} /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-ink transition hover:bg-burgundy hover:text-paper"><ChevronRight size={18} /></button>
        </>}
      </div>
      <div className="mt-3 flex items-start justify-between gap-4 text-sm" aria-live="polite">
        <p><strong className="font-medium">{s.title}.</strong> <span className="text-ink/70">{s.caption}</span>{s.generated && <span className="ml-2 text-xs text-mute">AI-generated illustration</span>}</p>
        <span className="shrink-0 tabular-nums text-mute">{i + 1} / {slides.length}</span>
      </div>
      {slides.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Choose image">
          {slides.map((t, n) => (
            <button key={t.src} type="button" role="tab" aria-selected={n === i} aria-label={t.title} onClick={() => { setDir(n > i ? 1 : -1); setI(n); }} className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 bg-block transition ${n === i ? "border-burgundy" : "border-transparent opacity-60 hover:opacity-100"}`}>
              {t.photo ? <img src={t.src} alt="" className="h-full w-full object-cover" /> : <CleanImage src={t.src} alt="" generated={t.generated} />}
            </button>
          ))}
        </div>
      )}
      {!photos.length && <p className="mt-4 rounded-xl border border-dashed border-ink/25 p-4 text-sm text-mute">Prototype photographs will appear here once they are added to <code>public/projects/photos/</code>.</p>}
    </div>
  );
}

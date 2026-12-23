import { has } from "../lib/assets";
import { motion } from "framer-motion";
// Shows only the photos that exist in public/projects/photos/.
export default function PhotoGallery({ photos = [] }) {
  const ok = photos.filter((p) => has(`/projects/photos/${p.file}`));
  if (!ok.length) return <p className="border border-dashed border-line p-6 text-sm text-mute">Prototype photographs will appear here once they are added.</p>;
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {ok.map((p, i) => (
        <motion.figure key={p.file} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 2) * 0.1, duration: 0.7 }} className="group">
          <div className="overflow-hidden border border-line"><img src={`/projects/photos/${p.file}`} alt={`${p.title}: ${p.caption}`} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" /></div>
          <figcaption className="mt-2 text-sm"><strong className="font-medium">{p.title}.</strong> <span className="text-mute">{p.caption}</span></figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

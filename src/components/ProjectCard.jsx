import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Chip } from "./ui";

// Reusable numbered card. Pass any object shaped like an entry in data/projects.js
export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.article initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }} className="group">
      <Link to={`/projects/${project.slug}`} aria-label={`View project ${project.number}: ${project.title}`} className="block bg-white shadow-[0_10px_40px_-18px_rgba(23,35,61,0.35)] transition duration-500 hover:-translate-y-1.5">
        <div className="relative aspect-[16/10] overflow-hidden bg-navy">
          <motion.img src={project.image} alt={project.imageAlt} loading="lazy"
            initial={{ clipPath: "inset(0 100% 0 0)" }} whileInView={{ clipPath: "inset(0 0% 0 0)" }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover object-center grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
          <span aria-hidden="true" className="absolute inset-0 bg-burgundy/50 mix-blend-screen transition duration-700 group-hover:opacity-0" />
          <span className="absolute bottom-2 left-4 font-display text-6xl font-medium leading-none text-white">{project.number}</span>
          <span className="absolute right-3 top-3 grid h-9 w-9 -translate-y-2 place-items-center rounded-full bg-white text-navy opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight size={16} /></span>
        </div>
        <div className="border-b-4 border-mustard p-5">
          <p className="font-display text-sm font-bold uppercase tracking-[0.12em]">{project.title}</p>
          <p className="mt-2 text-sm leading-6 text-navy/70">{project.short}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">{project.tags.slice(0, 4).map((t) => <Chip key={t}>{t}</Chip>)}</div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-burgundy">View project →</p>
        </div>
      </Link>
    </motion.article>
  );
}

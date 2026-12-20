import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Chip } from "./ui";
import ProjectCover from "./ProjectCover";

// Reusable. Pass any object shaped like an entry in data/projects.js
export default function ProjectCard({ project, index = 0 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const num = String(index + 1).padStart(2, "0");
  return (
    <motion.article ref={ref} layout initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.9, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }} className="group relative overflow-hidden rounded-2xl border border-line bg-card transition-[border-color,box-shadow] duration-500 hover:border-burgundy hover:shadow-[0_26px_60px_-30px_rgb(var(--burg)/.55)]">
      <Link to={`/projects/${project.slug}`} data-cursor-label="View project" aria-label={`View details: ${project.title}`} className="block">
        <div className="relative aspect-[16/11] overflow-hidden bg-block">
          <motion.div className="absolute -inset-y-[8%] inset-x-0 transition-transform duration-700 group-hover:scale-110" style={{ y }}><ProjectCover project={project} /></motion.div>
          <span aria-hidden="true" className="absolute inset-0 bg-burgblock/50 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0 dark:mix-blend-soft-light" />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <span className="absolute bottom-3 left-4 font-display text-6xl font-medium leading-none text-white transition-transform duration-500 group-hover:-translate-y-1">{num}</span>
          <span aria-hidden="true" className="absolute right-3 top-3 grid h-10 w-10 -translate-y-2 place-items-center rounded-full bg-paper text-ink opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight size={17} /></span>
        </div>
        <div className="p-6">
          <p className="text-xs text-burgundy">{project.category}</p>
          <h3 className="mt-1 font-display text-2xl font-medium leading-tight">{project.title}</h3>
          <p className="mt-3 text-sm leading-6 text-ink/70">{project.short}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">{project.tags.slice(0, 5).map((t) => <Chip key={t}>{t}</Chip>)}</div>
          <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium">View details<span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">→</span></p>
        </div>
      </Link>
      {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`} className="absolute bottom-5 right-5 grid h-10 w-10 place-items-center rounded-full border border-ink/25 bg-card transition hover:border-burgundy hover:text-burgundy"><Github size={16} /></a>}
    </motion.article>
  );
}

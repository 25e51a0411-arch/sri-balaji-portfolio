import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Github } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Chip } from "./ui";
import ProjectCover from "./ProjectCover";
gsap.registerPlugin(ScrollTrigger);

// Reusable. Pass any object shaped like an entry in data/projects.js
export default function ProjectCard({ project, index = 0 }) {
  const wrap = useRef(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 140, damping: 16 }), ry = useSpring(useMotionValue(0), { stiffness: 140, damping: 16 });
  const fine = () => matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".px", { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true } });
    }, wrap);
    return () => ctx.revert();
  }, []);
  const tilt = (e) => { if (!fine()) return; const r = wrap.current.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 9); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 9); };
  const num = String(project.number).padStart(3, "0").replace(/^0*(\d\d?)$/, (_, d) => d.padStart(3, "0"));
  return (
    <motion.article ref={wrap} data-cursor="view" onPointerMove={tilt} onPointerLeave={() => { rx.set(0); ry.set(0); }}
      initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 1, delay: (index % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className="group relative flex flex-col border border-line bg-card transition-shadow duration-500 hover:shadow-[0_30px_80px_-30px_rgba(240,100,63,0.55)]">
      <span className="glow-border" aria-hidden="true" />
      <Link to={`/projects/${project.slug}`} aria-label={`View project ${project.number}: ${project.title}`} className="relative block aspect-[16/11] overflow-hidden bg-ink">
        <motion.div className="absolute inset-0" initial={{ clipPath: "inset(100% 0 0 0)" }} whileInView={{ clipPath: "inset(0% 0 0 0)" }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
          <div className="px absolute -inset-y-[9%] inset-x-0 transition duration-700 group-hover:scale-110"><ProjectCover project={project} /></div>
        </motion.div>
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 overflow-hidden bg-ink/85 px-3 py-1 font-display text-3xl font-light text-bone transition-colors duration-500 group-hover:text-coral"><motion.span className="block transition duration-500 group-hover:-translate-y-0.5">{num}</motion.span></span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl leading-tight transition group-hover:text-coral">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-mute">{project.short}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">{project.tags.slice(0, 5).map((t) => <Chip key={t}>{t}</Chip>)}</div>
        <div className="mt-6 flex items-center justify-between">
          <Link to={`/projects/${project.slug}`} className="group/b flex items-center gap-3 text-sm"><span className="relative">View project<span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-coral transition-transform duration-300 group-hover/b:scale-x-100" /></span><span className="grid h-10 w-10 place-items-center bg-coral text-ink transition duration-300 group-hover/b:translate-x-2 group-hover/b:rotate-[-45deg]">→</span></Link>
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`} className="grid h-10 w-10 place-items-center border border-line transition hover:border-coral hover:text-coral"><Github size={16} /></a>}
        </div>
      </div>
    </motion.article>
  );
}

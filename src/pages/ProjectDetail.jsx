import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Github } from "lucide-react";
import { Chip, Reveal } from "../components/ui";
import CleanImage from "../components/CleanImage";
import ProjectCover from "../components/ProjectCover";
import PhotoGallery from "../components/PhotoGallery";
import { projects } from "../data/projects";

const Block = ({ label, children, className = "" }) => (
  <Reveal className={`border-t border-line py-8 ${className}`}>
    <div className="grid gap-4 md:grid-cols-[200px_1fr] md:gap-10">
      <p className="label pt-1">{label}</p>
      <div>{children}</div>
    </div>
  </Reveal>
);
const List = ({ items }) => <ul className="space-y-2 text-[15px] leading-7">{items.map((x) => <li key={x} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-coral" />{x}</li>)}</ul>;

export default function ProjectDetail() {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);
  useEffect(() => { if (p) document.title = `${p.title} | Sri Balaji Chekka`; return () => { document.title = "Sri Balaji Chekka — ECE Student Portfolio"; }; }, [p]);
  if (!p) return <Navigate to="/#projects" replace />;
  const others = projects.filter((x) => x.slug !== p.slug);

  return (
    <article className="shell pb-10 pt-28">
      <Link to="/#projects" className="pill !py-2"><ArrowLeft size={14} /> all projects</Link>

      <div className="mt-12 flex items-end gap-5">
        <motion.span initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="font-display text-[clamp(4rem,12vw,9rem)] font-light text-coral leading-[0.8]">{p.number}</motion.span>
        <p className="label pb-2">{p.status}</p>
      </div>
      <h1 className="mt-6 max-w-4xl font-display text-[clamp(2rem,5.5vw,4rem)] font-bold leading-[1.02] tracking-tight">{p.title}</h1>

      <motion.div initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ duration: 1.1, delay: 0.2 }} className="mt-10 overflow-hidden bg-card">
        <ProjectCover project={p} natural />
      </motion.div>

      <div className="mt-12">
        <Block label="overview"><p className="font-display text-xl leading-snug sm:text-2xl">{p.overview}</p>{p.team && <p className="mt-4 text-sm text-bone/60">{p.team}</p>}</Block>
        <Block label="problem statement"><p className="leading-7">{p.problem}</p></Block>
        {p.objective && <Block label="objective"><p className="leading-7">{p.objective}</p></Block>}
        <Block label="proposed solution"><p className="leading-7">{p.solution}</p></Block>
        <Block label="technologies"><div className="flex flex-wrap gap-2">{p.tags.map((t) => <Chip key={t}>{t}</Chip>)}</div></Block>
        <Block label="components used"><List items={p.components} /></Block>
        <Block label="system architecture">
          <ol className="flex flex-wrap items-center gap-2">
            {p.architecture.map((a, i) => (
              <li key={a} className="flex items-center gap-2">
                <span className="border border-line bg-card px-4 py-2.5 text-sm">{a}</span>
                {i < p.architecture.length - 1 && <span aria-hidden="true" className="text-coral">→</span>}
              </li>
            ))}
          </ol>
        </Block>
        <Block label="working principle">
          <ol className="space-y-3">{p.working.map((w, i) => <li key={w} className="flex gap-4 leading-7"><span className="font-mono text-xs text-coral pt-1.5">{String(i + 1).padStart(2, "0")}</span>{w}</li>)}</ol>
        </Block>
        <Block label="implementation details">
          <div className="grid gap-8 sm:grid-cols-3">
            {[["Implemented", p.implemented], ["In progress", p.inProgress], ["Planned", p.planned]].filter(([, l]) => l?.length).map(([t, l]) => (
              <div key={t}><p className="mb-3 font-display text-sm font-bold uppercase tracking-wider">{t}</p><List items={l} /></div>
            ))}
          </div>
        </Block>
        <Block label="project photographs"><PhotoGallery photos={p.photos} /></Block>
        <Block label="diagrams & illustrations">
          <div className="grid gap-6 sm:grid-cols-2">
            {p.visuals.map((v, i) => (
              <figure key={v.title}>
                {v.image ? <div className="overflow-hidden border border-line bg-card"><CleanImage src={v.image} alt={`${v.title}: ${v.caption}`} generated={v.generated} natural /></div>
                  : <div className="grid aspect-[4/3] place-items-center border border-dashed border-line p-6 text-center text-sm text-bone/55">{v.title}</div>}
                <figcaption className="mt-2 text-sm"><span className="font-mono text-xs text-coral">{String(i + 1).padStart(2, "0")}</span> <strong className="font-medium">{v.title}.</strong> <span className="text-bone/65">{v.caption}</span>{v.generated && <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-bone/45">AI-generated illustration</span>}</figcaption>
              </figure>
            ))}
          </div>
        </Block>
        {p.futureImprovements?.length > 0 && <Block label="limitations & future work"><List items={p.futureImprovements} /></Block>}
        {p.githubUrl && <Block label="source"><a href={p.githubUrl} target="_blank" rel="noreferrer" className="pill-solid"><Github size={14} /> GitHub repository</a></Block>}
      </div>

      {others.length > 0 && (
        <div className="mt-16">
          <p className="label mb-4">more projects</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} to={`/projects/${o.slug}`} className="group flex items-center gap-5 border border-line bg-card p-5 transition hover:-translate-y-1 hover:border-coral">
                <span className="font-display text-5xl">{o.number}</span>
                <span className="font-display text-sm font-bold uppercase tracking-wider">{o.title}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

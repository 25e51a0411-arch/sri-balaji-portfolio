import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { Chip, Reveal } from "../components/ui";
import ProjectGallery from "../components/ProjectGallery";
import Magnetic from "../components/Magnetic";
import { projects } from "../data/projects";

const List = ({ items }) => <ul className="space-y-2 leading-7">{items.map((x) => <li key={x} className="flex gap-3"><span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy" />{x}</li>)}</ul>;
const Row = ({ title, children }) => (
  <Reveal className="grid gap-4 border-t border-ink/20 py-10 md:grid-cols-[240px_1fr] md:gap-12"><h2 className="font-display text-xl font-medium">{title}</h2><div className="max-w-2xl">{children}</div></Reveal>
);

export default function ProjectDetail() {
  const { slug } = useParams();
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx < 0) return <Navigate to="/#projects" replace />;
  const p = projects[idx], others = projects.filter((x) => x.slug !== slug);
  const facts = [["Category", p.category], ["Status", p.status], ["Built with", p.tags.slice(0, 4).join(", ")], p.team && ["Team", p.team]].filter(Boolean);
  return (
    <article className="shell pb-10 pt-28">
      <Link to="/#projects" className="pill !py-2" data-cursor-label="Close"><ArrowLeft size={14} /> All projects</Link>
      <div className="mt-10 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <motion.p initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.5 }} className="font-display text-[clamp(4rem,10vw,7rem)] font-light leading-[0.85]">{String(idx + 1).padStart(2, "0")}</motion.p>
          <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.05] tracking-tight">{p.title}</h1>
          <p className="mt-5 text-ink/75">{p.overview}</p>
          <dl className="mt-8 divide-y divide-line border-y border-line text-sm">{facts.map(([k, v]) => <div key={k} className="grid grid-cols-[100px_1fr] gap-3 py-2.5"><dt className="text-mute">{k}</dt><dd>{v}</dd></div>)}</dl>
          {p.githubUrl && <Magnetic className="mt-6"><a href={p.githubUrl} target="_blank" rel="noreferrer" className="pill-solid"><Github size={14} /> GitHub repository <ArrowUpRight size={14} /></a></Magnetic>}
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.55 }}><ProjectGallery project={p} /></motion.div>
      </div>
      <div className="mt-20">
        <Row title="Problem statement"><p>{p.problem}</p></Row>
        {p.objective && <Row title="Objective"><p>{p.objective}</p></Row>}
        <Row title="Proposed solution"><p>{p.solution}</p></Row>
        <Row title="Technologies used"><div className="flex flex-wrap gap-2">{p.tags.map((t) => <Chip key={t}>{t}</Chip>)}</div></Row>
        <Row title="Hardware components"><List items={p.components} /></Row>
        <Row title="System architecture">
          <ol className="flex flex-wrap items-center gap-2">{p.architecture.map((a, i) => <li key={a} className="flex items-center gap-2"><span className="rounded-lg border border-ink/30 bg-card px-4 py-2.5 text-sm">{a}</span>{i < p.architecture.length - 1 && <span aria-hidden="true" className="text-burgundy">→</span>}</li>)}</ol>
        </Row>
        <Row title="Working principle"><ol className="space-y-3">{p.working.map((w, i) => <li key={w} className="flex gap-4 leading-7"><span className="pt-1.5 text-xs tabular-nums text-burgundy">{String(i + 1).padStart(2, "0")}</span>{w}</li>)}</ol></Row>
        <Row title="Implementation details">
          <div className="grid gap-8 sm:grid-cols-3">{[["Implemented", p.implemented], ["In progress", p.inProgress], ["Planned", p.planned]].filter(([, l]) => l?.length).map(([t, l]) => <div key={t}><h3 className="mb-3 text-sm font-medium">{t}</h3><List items={l} /></div>)}</div>
        </Row>
        {p.futureImprovements?.length > 0 && <Row title="Limitations & future work"><List items={p.futureImprovements} /></Row>}
      </div>
      {others.length > 0 && (
        <div className="mt-8 border-t border-ink/20 pt-10"><h2 className="font-display text-xl font-medium">More projects</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">{others.map((o) => <Link key={o.slug} to={`/projects/${o.slug}`} data-cursor-label="View project" className="group surface flex items-center justify-between gap-4 p-5 transition hover:-translate-y-1 hover:border-burgundy"><span className="font-display text-lg font-medium">{o.title}</span><ArrowUpRight className="shrink-0 transition group-hover:rotate-12" /></Link>)}</div></div>
      )}
    </article>
  );
}

import { motion } from "framer-motion";
import { Code2, Cpu, Globe, Wrench } from "lucide-react";
import { SectionTitle } from "./ui";
import { skillGroups } from "../data/skills";
const icons = { code: Code2, cpu: Cpu, wrench: Wrench, globe: Globe };
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } };

export default function Skills() {
  return (
    <section id="skills" className="shell pt-28 sm:pt-40">
      <SectionTitle no="02" title="SKILLS" note="The tools I use, grouped by what they help me build." />
      <div className="mt-14 grid gap-5 sm:grid-cols-2">
        {skillGroups.map((g, i) => {
          const Icon = icons[g.icon] || Code2;
          return (
            <motion.article key={g.title} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: i * 0.08 } } }} whileHover={{ y: -6 }}
              className="surface group relative overflow-hidden p-7 transition-[border-color,box-shadow] duration-500 hover:border-burgundy hover:shadow-[0_20px_50px_-28px_rgb(var(--burg)/.6)]">
              <motion.span variants={item} whileHover={{ rotate: [0, -12, 10, 0], scale: 1.12 }} className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-sky/40 text-burgundy"><Icon size={22} strokeWidth={1.5} /></motion.span>
              <motion.h3 variants={item} className="font-display text-2xl font-medium">{g.title}</motion.h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => <motion.li key={s} variants={item} whileHover={{ y: -2 }} className="rounded-full border border-ink/20 px-3.5 py-1.5 text-sm transition-colors hover:border-burgundy hover:bg-burgundy hover:text-paper">{s}</motion.li>)}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

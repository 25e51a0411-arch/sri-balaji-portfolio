import { useState } from "react";
import { has } from "../lib/assets";
import CleanImage from "./CleanImage";
// Uses the real cover photo if it exists, otherwise the illustration.
export default function ProjectCover({ project, natural = false }) {
  const [bad, setBad] = useState(!has(project.cover));
  if (bad) return <CleanImage src={project.image} alt={project.imageAlt} generated={project.imageGenerated} natural={natural} />;
  return <CleanImage src={project.cover} alt={project.imageAlt} natural={natural} position={project.coverPosition} onError={() => setBad(true)} />;
}

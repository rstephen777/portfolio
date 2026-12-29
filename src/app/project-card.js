/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Arrow } from "./icons";

export const projectLink = ({ slug }) => (slug ? `/projects/${slug}` : "/#majdoori");

export default function ProjectCard({ project, style }) {
  return (
    <Link href={projectLink(project)} className="project" style={style}>
      <img src={project.image} alt="" />
      <span className="project-text">
        <span className="project-title">{project.headline ?? project.title}</span>
        {project.slug && <Arrow />}
      </span>
      {project.tags && (
        <span className="project-tags">
          {project.tags.map(([emoji, tag]) => (
            <span key={tag}>
              <span>
                <i aria-hidden="true">{emoji}</i> {tag}
              </span>
            </span>
          ))}
        </span>
      )}
    </Link>
  );
}

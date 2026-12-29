/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Arrow } from "./icons";

export default function ProjectCard({ project, id, style }) {
  // Without a page of its own there is nothing to open, so it is a plain <a> that isn't a link
  const Card = project.slug ? Link : "a";
  return (
    <Card id={id} href={project.slug && `/projects/${project.slug}`} className="project" style={style}>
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
    </Card>
  );
}

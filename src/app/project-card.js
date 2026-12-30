/* eslint-disable @next/next/no-img-element */
import { Arrow } from "./icons";
import Tilt from "./tilt";

export default function ProjectCard({ project, id, style }) {
  // Without a page of its own there is nothing to open, so it gets no href
  return (
    <Tilt id={id} href={project.slug && `/projects/${project.slug}`} className="project" style={style}>
      <img src={project.image} alt="" />
      <span className="project-text">
        <span className="project-title">{project.headline ?? project.title}</span>
        {project.slug && <Arrow />}
      </span>
      {project.tags && (
        <span className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </span>
      )}
    </Tilt>
  );
}

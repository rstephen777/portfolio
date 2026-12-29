import { notFound } from "next/navigation";
import Crumbs from "../../crumbs";
import Footer from "../../footer";
import ProjectCard from "../../project-card";
import SmoothScroll from "../../smooth-scroll";
import { projects } from "../../content";
import ScrubberStory from "./scrubber-story";

// Every project tells its story with things from its own world; the frame around it is shared.
const stories = { "scrubber-app": ScrubberStory };

// One page for each project in content.js that has a slug
export const dynamicParams = false;
export const generateStaticParams = () => projects.filter(({ slug }) => slug).map(({ slug }) => ({ slug }));

const find = async (params) => {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug);
};

export async function generateMetadata({ params }) {
  const project = await find(params);
  return project && { title: `${project.title} | Reuben`, description: project.headline };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = await find(params);
  if (!project) notFound();

  const { title, page } = project;
  const Story = stories[slug];
  const others = projects.filter((other) => other !== project).slice(0, 3);

  return (
    <>
      <div className="side-ruler" aria-hidden="true" />
      <div className="side-marker" aria-hidden="true" />
      <SmoothScroll />
      <Crumbs title={title} slug={slug} />

      <main id="wassup" className="case">
        <Story title={title} page={page} />

        <section className="case-more">
          <h2>View other projects</h2>
          <div>
            {others.map((other) => (
              <ProjectCard key={other.title} project={other} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

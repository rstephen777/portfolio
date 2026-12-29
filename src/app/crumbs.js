import Link from "next/link";
import { name } from "./content";
import { Avatar } from "./icons";

// The floating pill on project pages: it says where you are, and Work returns to this project's card on the home page
export default function Crumbs({ title, slug }) {
  return (
    <header className="bar is-pill crumbs">
      <Link href="/" className="bar-name" aria-label={`${name}, home`}>
        <Avatar />
      </Link>
      <nav aria-label="Breadcrumb">
        <ol>
          <li>
            <Link href={`/#${slug}`}>Work</Link>
          </li>
          <li aria-current="page">
            Project <i aria-hidden="true">|</i> {title}
          </li>
        </ol>
      </nav>
    </header>
  );
}

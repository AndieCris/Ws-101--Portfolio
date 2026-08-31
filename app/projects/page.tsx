import { ProjectCard } from "@/components/ProjectCard";

export const metadata = { title: "Projects" };

const projects = [
  { title: "Morrow Health", description: "A calmer way for families to manage everyday care together.", tags: ["Product design", "Research"], visual: "visual-green", href: "https://www.behance.net" },
  { title: "Common Ground", description: "Helping local communities find shared spaces and shared purpose.", tags: ["Brand identity", "Web design"], visual: "visual-peach", href: "https://www.behance.net" },
  { title: "Field Notes", description: "A thoughtful toolkit for teams doing their best work remotely.", tags: ["UX strategy", "Design system"], visual: "visual-yellow", href: "https://github.com" },
  { title: "Pollen", description: "Making the small, daily rituals of growing plants feel rewarding.", tags: ["Mobile app", "Interaction"], visual: "visual-blue", href: "https://www.behance.net" },
];

export default function Projects() {
  return <div className="container"><section className="page-intro"><h1>A few things I&apos;ve helped bring to life.</h1></section><section className="projects-grid">{projects.map((project) => <ProjectCard {...project} key={project.title} />)}</section></div>;
}
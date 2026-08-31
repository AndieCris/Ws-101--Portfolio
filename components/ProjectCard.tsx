type ProjectCardProps = { title: string; description: string; tags: string[]; visual: string; href: string };

export function ProjectCard({ title, description, tags, visual, href }: ProjectCardProps) {
  return <article className="project-card">
    <div className={`project-visual ${visual}`} aria-hidden="true"><span className="visual-mark" /></div>
    <div className="project-meta"><div><h2>{title}</h2><p>{description}</p><div className="tag-list">{tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div><a className="project-link" href={href} target="_blank" rel="noreferrer" aria-label={`View ${title}`}>↗</a></div>
  </article>;
}
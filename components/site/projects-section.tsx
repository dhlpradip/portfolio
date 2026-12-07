import Link from "next/link";
import Image from "next/image";
import { siteData } from "@/lib/data";

export function ProjectsSection() {
  const projects = siteData.projects;
  return <section className="archive">
    <div className="archive-head"><h1>Project archive</h1></div>
    {projects.map(project => {
      const href = project.caseStudy ? "/projects/" + project.caseStudy : project.link;
      return <article className="work-row" key={project.title}>
        <Image alt="" src={project.imgUrl} width={108} height={72} className="work-thumb"/>
        <div><h3>{href ? <Link href={href}>{project.title} ↗</Link> : project.title}</h3><p>{project.desc}</p>{project.role && <small>{project.role}</small>}</div>
        <span className="work-stack">{project.stack?.join(" / ")}</span>
      </article>;
    })}
  </section>;
}

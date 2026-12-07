import { siteData } from "@/lib/data";

export function ExperienceSection() {
  return <div className="career">
    <h1 className="folio-title">Experience</h1>
    {siteData.experience.map(item => <article key={item.company + item.year}>
      <div className="dateline">{item.year}<br/>{item.location}</div>
      <div>
        <h2>{item.companyLink ? <a href={item.companyLink}>{item.company} ↗</a> : item.company}</h2>
        <h3>{item.title}</h3>
        <p>{item.summary || item.desc}</p>
        {item.bullets && <ul>{item.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>}
      </div>
    </article>)}
  </div>;
}

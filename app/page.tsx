import { ProjectDemo } from "@/components/site/project-demos";
import { NakshaDemo } from "@/components/site/naksha-demo";
import Link from "next/link";
import { LoopMachine } from "@/components/site/loop-machine";
import { featuredProjects, homeIntro, personalIntro, loopIntro, variconResult } from "@/lib/home";

export default function HomePage() {
  return <div className="profile-feed">
    <section className="introduction" aria-label="Introduction">
      <p>{homeIntro}</p>
      <p>{personalIntro}</p>
    </section>
    <section className="practice">
      <h2>Professional work</h2>
      <p>{variconResult}</p>
      <Link href="/experience">Work history <span aria-hidden>↗</span></Link>
    </section>
    <section className="personal-projects">
      <div className="feed-heading"><h2>Personal projects</h2><Link href="/projects">Project archive ↗</Link></div>
      {featuredProjects.filter(p => p.slug === "kaileko").map(p =>
        <ProjectDemo key={p.slug} project={{slug: p.slug, title: p.title, summary: p.summary, live: p.project.link!}}/>
      )}
      <NakshaDemo/>
      <article className="music-entry">
        <h3><Link href="/projects/empty-orchestra">Empty Orchestra ↗</Link></h3>
        <p>I built a karaoke maker for the songs that never got an instrumental release. Here’s a little sequencer to play with.</p>
        <LoopMachine/>
        <p className="instrument-caption">{loopIntro}</p>
      </article>
    </section>
  </div>;
}

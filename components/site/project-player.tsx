"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Feature = { title: string; slug: string; summary: string };

export function ProjectPlayer({ projects }: { projects: Feature[] }) {
  const [index, setIndex] = useState(0);
  const project = projects[index];
  return <section className="player" aria-label="Selected projects">
    <div className="player-stage" data-project={project.slug}>
      <Image key={project.slug} className="print-art" src={'/prints/'+project.slug+'.webp'} width={1100} height={600} alt="" priority sizes="(max-width: 650px) 100vw, 65vw" />
      <div className="player-info" aria-live="polite">
        <span className="player-counter">Selected work <b>{String(index + 1).padStart(2,'0')} / 03</b></span>
        <h2>{project.title}</h2>
        <p>{project.summary}</p>
        <Link href={'/projects/'+project.slug}>Read case study <span aria-hidden>↗</span></Link>
      </div>
    </div>
    <div className="player-controls" role="group" aria-label="Choose a project">
      {projects.map((item,i) => <button key={item.slug} type="button" aria-pressed={i===index} onClick={()=>setIndex(i)}>
        <span className="project-dot" aria-hidden/>{item.title}
      </button>)}
      <Link href="/projects">All projects ↗</Link>
    </div>
  </section>;
}

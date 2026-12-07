import { naksha } from "./nepal-naksha";
import { bouquets, npr, rounds } from "./project-demos";
import { featuredProjects, homeIntro, personalIntro, variconResult, loopIntro } from "./home";
import { siteData as data } from "@/lib/data";
import { caseStudies } from "@/lib/case-studies";
import { features } from "@/lib/features";
import { getWritings } from "@/lib/writings";
import { fetchRepos } from "@/components/site/github-repos";

const base = data.siteMeta.domain.replace(/\/$/, "");
const link = (label: string, path: string) => `[${label}](${new URL(path, base).href})`;
const section = (title: string, ...lines: (string | undefined)[]) =>
  ["## " + title, ...lines.filter(Boolean)].join("\n\n");

export async function portfolioIndex() {
  const paths = ["", "/projects", "/experience", "/about", "/contact", ...caseStudies.map(s => "/projects/" + s.slug)];
  if (features.writingsPublic) paths.push("/writings", ...(await getWritings()).map(w => "/writings/" + w.slug));
  return ["# " + data.name, data.siteMeta.description, ...paths.map(path => "- " + link(path || "Home", "/llm" + path))].join("\n\n");
}

export async function portfolioText(path: string) {
  let body: string;
  if (path === "/") {
    body = [
      "Senior frontend & product engineer", data.address, homeIntro, personalIntro, variconResult, link("Résumé", data.resumeUrl),
      section("Featured project — Empty Orchestra", "A karaoke maker for the songs that never got an instrumental release.", "Interactive homepage sequencer: eight steps, three tracks (lead, bass and kick), 112 BPM.", loopIntro),
      section("Kaileko — playable preview", "Guess each photograph’s estimated year. Matching the archive year earns 1,000 points. Each year off subtracts 20 points, down to zero. The scorecard shows the round and cumulative scores.", ...rounds.map(r => r.alt + ". Estimated year: " + r.year + ". " + link(r.photographer + " / Rounds Imaging", r.source))),
      ...featuredProjects.map(({project: p, summary}) => section(p.title, summary, p.desc, p.role, p.stack?.join(", "), p.caseStudy && link("Case study", "/llm/projects/"+p.caseStudy), p.link)),
      link("Nepal Naksha on GitHub", naksha.github), link("Install Nepal Naksha", naksha.npm),

    ].filter(Boolean).join("\n\n");
  } else if (path === "/projects") {
    const repos = await fetchRepos();
    body = [...data.projects.map(p => section(p.title,p.desc,p.role,p.impact,p.category,p.stack?.join(", "),p.link,p.caseStudy && link("Case study", "/llm/projects/"+p.caseStudy))), ...repos.map(r => section(r.name,r.description ?? "",r.html_url,r.language ?? "",`${r.stargazers_count} stars, ${r.forks_count} forks`))].join("\n\n");
  } else if (path === "/experience") {
    body = data.experience.map(e => section(e.title+" — "+e.company,e.year,e.location,e.companyLink,e.summary,e.desc,...(e.bullets ?? []))).join("\n\n");
  } else if (path === "/about") {
    body = [...data.about.fullParagraphs,...data.about.multilingualLines,data.about.closingParagraph,...data.capabilityGroups.map(g => section(g.name,g.skills.join(", "))),...data.education.map(e => section(e.school,e.level,e.duration))].join("\n\n");
  } else if (path === "/contact") {
    body = [data.contactSubheading,data.email,data.phone,data.address,...data.socials.map(s => link(s.name,s.href))].join("\n\n");
  } else if (path.startsWith("/projects/")) {
    const study = caseStudies.find(s => path === "/projects/"+s.slug);
    if (!study) return;
    body = section(study.title,study.tagline,study.year,study.stack.join(", "),study.repoUrl,study.liveUrl,study.packageUrl,...study.sections.map(s => section(s.heading,...s.paragraphs)));
    if (study.slug === "preety-flower-shop") body += "\n\n" + section("Sample cart", ...bouquets.map(b => b.name + " — " + npr(b.price)));
  } else if (features.writingsPublic && (path === "/writings" || path.startsWith("/writings/"))) {
    const writings = await getWritings();
    if (path === "/writings") body = writings.map(w => section(link(w.title,"/llm/writings/"+w.slug),w.excerpt,w.publishedAt,w.type,w.language)).join("\n\n");
    else {
      const writing = writings.find(w => path === "/writings/"+w.slug);
      if (!writing) return;
      body = section(writing.title,writing.publishedAt,writing.language,writing.type,writing.excerpt,writing.body.join("\n"));
    }
  } else return;
  return [`# ${data.name} · ${path === "/" ? "Home" : path.slice(1)}`,link("Human view",path),body,...data.socials.map(s => link(s.name,s.href)),...(features.writingsPublic ? [link("Writings","/llm/writings")] : []),link("Mind","https://mind.erpradeepdahal.com.np/"),link("All LLM views","/llms.txt")].join("\n\n")+"\n";
}

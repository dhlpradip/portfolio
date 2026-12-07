import { siteData } from "./data";
import { naksha } from "./nepal-naksha";

export const homeIntro = "I’m Pradeep. I build software in Kathmandu, from tools that civil contractors use on site to the system players use to register for the Nepal Premier League.";
export const personalIntro = "I specialize in frontend development with React. I’m challenging myself to build backend services, mobile apps, and AI applications, using AI tools to help me learn as I go.";
export const variconResult = "At Varicon, I worked on the scheduler used by more than 100 contractors and workers. One of my favourite fixes took progress claims from five minutes to a few seconds.";
export const loopIntro = "Tap the pads to edit this loop. Mute the lead to hear the backing track on its own.";

const selections = [
  { slug: naksha.slug, summary: naksha.description },
  { slug: "kaileko", summary: "Guess the year of a photograph from Nepal’s past." },
  { slug: "empty-orchestra", summary: "Turn a favourite track into a karaoke instrumental with vocal separation." },

];

export const featuredProjects = selections.map(item => {
  const project = siteData.projects.find(project => project.caseStudy === item.slug);
  if (!project) throw new Error("Missing featured project: " + item.slug);
  return { ...item, title: project.title, project };
});

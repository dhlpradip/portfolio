"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import { TooltipProvider } from "@/components/ui/tooltip";

const pages = ["Overview", "Projects", "Experience", "About", "Contact"];

export function Navbar({ resumeUrl }: { resumeUrl: string }) {
  const path = usePathname();
  const Name = path === "/" ? "h1" : "div";
  return <header className="identity">
    <a href="#content" className="sr-only focus:not-sr-only">Skip to content</a>
    <div className="identity-name">
      <p lang="ne">प्रदिप दाहाल</p>
      <Name><Link href="/">Pradeep Dahal</Link></Name>
      <p>Senior frontend &amp; product engineer</p>
      <small>Kathmandu, Nepal</small>
    </div>
    <nav aria-label="Portfolio">{pages.map(name => {
      const href = name === "Overview" ? "/" : "/" + name.toLowerCase();
      const active = path === href || (href !== "/" && path.startsWith(href + "/"));
      return <Link aria-current={active ? "page" : undefined} key={href} href={href}>{name}</Link>;
    })}</nav>
    <div className="identity-tools">
      <a href={resumeUrl}>Résumé ↗</a>
      <a type="text/markdown" rel="alternate" href={"/llm" + (path === "/" ? "" : path)}>LLM view ↗</a>
      <TooltipProvider><ThemeToggle /></TooltipProvider>
    </div>
  </header>;
}

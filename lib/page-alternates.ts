export function pageAlternates(path: string) {
  return {
    canonical: path,
    types: { "text/markdown": "/llm" + (path === "/" ? "" : path) },
  };
}

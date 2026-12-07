import { portfolioText } from "@/lib/portfolio-text";

export async function GET(_request: Request, {params}: {params: Promise<{path?: string[]}>}) {
  const {path} = await params;
  const content = await portfolioText("/" + (path ?? []).join("/"));
  return new Response(content ?? "Page not found", {
    status: content ? 200 : 404,
    headers: {"Content-Type":"text/markdown; charset=utf-8"},
  });
}

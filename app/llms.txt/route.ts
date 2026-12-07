import { portfolioIndex } from "@/lib/portfolio-text";

export async function GET() {
  return new Response(await portfolioIndex(), {headers: {"Content-Type":"text/plain; charset=utf-8"}});
}

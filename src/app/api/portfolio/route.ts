import { getPortfolioContent } from "@/lib/blob-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const content = await getPortfolioContent();
  return Response.json(content, {
    headers: { "Cache-Control": "no-store" },
  });
}

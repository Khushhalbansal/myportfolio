import { z } from "zod";
import { listChatMessages, saveChatMessage } from "@/lib/blob-store";

export const dynamic = "force-dynamic";

const ChatPostSchema = z.object({
  sessionId: z.string().trim().min(1).max(80),
  username: z.string().trim().min(1).max(40),
  avatar: z.string().trim().min(1).max(40),
  color: z.string().trim().max(20).optional(),
  content: z
    .string()
    .trim()
    .min(1, "Message cannot be empty.")
    .max(500, "Message must be 500 characters or fewer."),
});

function countryCodeToFlag(code: string): string {
  if (!/^[A-Z]{2}$/.test(code)) return "🌐";
  return String.fromCodePoint(
    ...code.split("").map((c) => 0x1f1e6 + c.charCodeAt(0) - 65)
  );
}

export async function GET() {
  const messages = await listChatMessages();
  return Response.json(
    { messages },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = ChatPostSchema.safeParse(body);
    if (!parsed.success) {
      return Response.json(
        { error: parsed.error.issues[0]?.message || "Invalid chat message" },
        { status: 400 }
      );
    }

    const country = (
      req.headers.get("x-vercel-ip-country") || ""
    ).toUpperCase();
    const flag = countryCodeToFlag(country);

    const saved = await saveChatMessage({
      ...parsed.data,
      country,
      flag,
    });

    return Response.json({ message: saved });
  } catch (error) {
    console.error("Chat POST failed:", error);
    return Response.json(
      { error: "Unable to send message right now." },
      { status: 500 }
    );
  }
}

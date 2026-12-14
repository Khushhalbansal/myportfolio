import { requireAdmin } from "@/lib/admin-auth";
import { deleteChatMessage, listChatMessages } from "@/lib/blob-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const denied = requireAdmin();
  if (denied) return denied;
  const messages = await listChatMessages(100);
  return Response.json({ messages });
}

export async function DELETE(req: Request) {
  const denied = requireAdmin();
  if (denied) return denied;
  const { pathname } = (await req.json()) as { pathname?: string };
  if (!pathname) {
    return Response.json({ error: "Missing pathname" }, { status: 400 });
  }
  const ok = await deleteChatMessage(pathname);
  if (!ok) {
    return Response.json({ error: "Unable to delete" }, { status: 400 });
  }
  return Response.json({ ok: true });
}

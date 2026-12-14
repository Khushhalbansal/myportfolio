import { requireAdmin } from "@/lib/admin-auth";
import {
  deleteContactMessage,
  listContactMessages,
  setContactMessageRead,
} from "@/lib/blob-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const denied = requireAdmin();
  if (denied) return denied;
  const messages = await listContactMessages();
  return Response.json({ messages });
}

export async function PATCH(req: Request) {
  const denied = requireAdmin();
  if (denied) return denied;

  const { pathname, read } = (await req.json()) as {
    pathname?: string;
    read?: boolean;
  };
  if (!pathname || typeof read !== "boolean") {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
  const updated = await setContactMessageRead(pathname, read);
  if (!updated) {
    return Response.json({ error: "Message not found" }, { status: 404 });
  }
  return Response.json({ message: updated });
}

export async function DELETE(req: Request) {
  const denied = requireAdmin();
  if (denied) return denied;

  const { pathname } = (await req.json()) as { pathname?: string };
  if (!pathname) {
    return Response.json({ error: "Missing pathname" }, { status: 400 });
  }
  const deleted = await deleteContactMessage(pathname);
  if (!deleted) {
    return Response.json({ error: "Unable to delete" }, { status: 400 });
  }
  return Response.json({ ok: true });
}

import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  isAdminAuthenticated,
  verifyAdminPassword,
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

const attempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 10;
const WINDOW_MS = 15 * 60 * 1000;

function getClientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function GET() {
  return Response.json({ authenticated: isAdminAuthenticated() });
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const now = Date.now();
  const entry = attempts.get(ip);
  if (entry && entry.resetAt > now && entry.count >= MAX_ATTEMPTS) {
    return Response.json(
      { error: "Too many login attempts. Please try again later." },
      { status: 429 }
    );
  }

  try {
    const { password } = (await req.json()) as { password?: string };
    if (!password || !verifyAdminPassword(password)) {
      const nextCount = entry && entry.resetAt > now ? entry.count + 1 : 1;
      attempts.set(ip, { count: nextCount, resetAt: now + WINDOW_MS });
      return Response.json({ error: "Invalid password" }, { status: 401 });
    }

    attempts.delete(ip);
    const token = createAdminSessionToken();
    const secureFlag = process.env.NODE_ENV === "production" ? "; Secure" : "";
    return Response.json(
      { ok: true },
      {
        headers: {
          "Set-Cookie": `${ADMIN_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}${secureFlag}`,
        },
      }
    );
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
}

import crypto from "crypto";
import { del, get, list, put } from "@vercel/blob";
import { DEFAULT_PORTFOLIO_CONTENT } from "./portfolio-defaults";
import type {
  ChatMessage,
  ContactMessage,
  PortfolioContent,
} from "./portfolio-types";

const CONTENT_PATH = "portfolio/content.json";
const MESSAGES_PREFIX = "messages/";
const CHAT_PREFIX = "chat/";
const MEDIA_PREFIX = "media/";

function hasBlobToken(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

async function readPrivateJson<T>(pathname: string): Promise<T | null> {
  if (!hasBlobToken()) return null;
  try {
    const result = await get(pathname, { access: "private", useCache: false });
    if (!result || result.statusCode !== 200 || !result.stream) return null;
    const text = await new Response(result.stream).text();
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

export async function getPortfolioContent(): Promise<PortfolioContent> {
  const stored = await readPrivateJson<Partial<PortfolioContent>>(CONTENT_PATH);
  if (!stored) return DEFAULT_PORTFOLIO_CONTENT;

  return {
    profile: {
      ...DEFAULT_PORTFOLIO_CONTENT.profile,
      ...stored.profile,
      social: {
        ...DEFAULT_PORTFOLIO_CONTENT.profile.social,
        ...stored.profile?.social,
      },
    },
    projects: Array.isArray(stored.projects)
      ? stored.projects
      : DEFAULT_PORTFOLIO_CONTENT.projects,
    experience: Array.isArray(stored.experience)
      ? stored.experience
      : DEFAULT_PORTFOLIO_CONTENT.experience,
    updatedAt: stored.updatedAt || DEFAULT_PORTFOLIO_CONTENT.updatedAt,
  };
}

export async function savePortfolioContent(
  content: PortfolioContent
): Promise<PortfolioContent> {
  if (!hasBlobToken()) {
    throw new Error("BLOB_READ_WRITE_TOKEN is not configured");
  }
  const nextContent: PortfolioContent = {
    ...content,
    updatedAt: new Date().toISOString(),
  };
  await put(CONTENT_PATH, JSON.stringify(nextContent, null, 2), {
    access: "private",
    allowOverwrite: true,
    contentType: "application/json",
  });
  return nextContent;
}

export async function saveContactMessage(input: {
  fullName: string;
  email: string;
  message: string;
  emailSent: boolean;
  emailNote?: string;
}): Promise<ContactMessage> {
  if (!hasBlobToken()) {
    throw new Error("BLOB_READ_WRITE_TOKEN is not configured");
  }
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const pathname = `${MESSAGES_PREFIX}${Date.now()}-${id}.json`;
  const record: ContactMessage = {
    id,
    pathname,
    fullName: input.fullName,
    email: input.email,
    message: input.message,
    createdAt,
    read: false,
    emailSent: input.emailSent,
    emailNote: input.emailNote,
  };
  await put(pathname, JSON.stringify(record, null, 2), {
    access: "private",
    allowOverwrite: false,
    contentType: "application/json",
  });
  return record;
}

export async function listContactMessages(): Promise<ContactMessage[]> {
  if (!hasBlobToken()) return [];
  const { blobs } = await list({ prefix: MESSAGES_PREFIX });
  const records = await Promise.all(
    blobs.map((b) => readPrivateJson<ContactMessage>(b.pathname))
  );
  return records
    .filter((item): item is ContactMessage => item !== null)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}

export async function setContactMessageRead(
  pathname: string,
  read: boolean
): Promise<ContactMessage | null> {
  if (!pathname.startsWith(MESSAGES_PREFIX)) return null;
  const existing = await readPrivateJson<ContactMessage>(pathname);
  if (!existing) return null;
  const updated: ContactMessage = { ...existing, read };
  await put(pathname, JSON.stringify(updated, null, 2), {
    access: "private",
    allowOverwrite: true,
    contentType: "application/json",
  });
  return updated;
}

export async function deleteContactMessage(pathname: string): Promise<boolean> {
  if (!hasBlobToken() || !pathname.startsWith(MESSAGES_PREFIX)) return false;
  await del(pathname);
  return true;
}

export async function uploadPortfolioMedia(
  folder: "resume" | "projects",
  file: File
): Promise<string> {
  if (!hasBlobToken()) {
    throw new Error("BLOB_READ_WRITE_TOKEN is not configured");
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const pathname = `${MEDIA_PREFIX}${folder}/${Date.now()}-${safeName}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await put(pathname, buffer, {
    access: "private",
    allowOverwrite: false,
    contentType: file.type || "application/octet-stream",
  });
  return `/api/asset?path=${encodeURIComponent(pathname)}`;
}

export async function getPublicPortfolioMedia(pathname: string) {
  if (
    !hasBlobToken() ||
    !pathname.startsWith(MEDIA_PREFIX) ||
    pathname.includes("..")
  ) {
    return null;
  }
  return get(pathname, { access: "private" });
}

export async function listChatMessages(limit = 60): Promise<ChatMessage[]> {
  if (!hasBlobToken()) return [];
  const { blobs } = await list({ prefix: CHAT_PREFIX });
  const recentBlobs = [...blobs]
    .sort((a, b) => a.pathname.localeCompare(b.pathname))
    .slice(-limit);
  const records = await Promise.all(
    recentBlobs.map((b) => readPrivateJson<ChatMessage>(b.pathname))
  );
  return records
    .filter((item): item is ChatMessage => item !== null)
    .sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
}

export async function saveChatMessage(input: {
  sessionId: string;
  username: string;
  avatar: string;
  color?: string;
  country: string;
  flag: string;
  content: string;
}): Promise<ChatMessage> {
  if (!hasBlobToken()) {
    throw new Error("BLOB_READ_WRITE_TOKEN is not configured");
  }
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const pathname = `${CHAT_PREFIX}${Date.now()}-${id}.json`;
  const record: ChatMessage = {
    id,
    pathname,
    sessionId: input.sessionId,
    username: input.username,
    avatar: input.avatar,
    color: input.color,
    country: input.country,
    flag: input.flag,
    content: input.content,
    createdAt,
  };
  await put(pathname, JSON.stringify(record, null, 2), {
    access: "private",
    allowOverwrite: false,
    contentType: "application/json",
  });
  return record;
}

export async function deleteChatMessage(pathname: string): Promise<boolean> {
  if (!hasBlobToken() || !pathname.startsWith(CHAT_PREFIX)) return false;
  await del(pathname);
  return true;
}

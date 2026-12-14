import { requireAdmin } from "@/lib/admin-auth";
import { uploadPortfolioMedia } from "@/lib/blob-store";

export const dynamic = "force-dynamic";

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED_RESUME_TYPES = new Set(["application/pdf"]);
const ALLOWED_IMAGE_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
]);

export async function POST(req: Request) {
  const denied = requireAdmin();
  if (denied) return denied;

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const folder = formData.get("folder");

    if (!(file instanceof File)) {
      return Response.json({ error: "Missing file" }, { status: 400 });
    }
    if (folder !== "resume" && folder !== "projects") {
      return Response.json({ error: "Invalid folder" }, { status: 400 });
    }
    if (file.size === 0 || file.size > MAX_FILE_BYTES) {
      return Response.json(
        { error: "File size must be between 1 byte and 10 MB" },
        { status: 400 }
      );
    }

    const allowed =
      folder === "resume" ? ALLOWED_RESUME_TYPES : ALLOWED_IMAGE_TYPES;
    if (!allowed.has(file.type)) {
      return Response.json(
        {
          error:
            folder === "resume"
              ? "Resume upload must be a PDF file"
              : "Project image must be PNG, JPEG, WEBP, or GIF",
        },
        { status: 400 }
      );
    }

    const url = await uploadPortfolioMedia(folder, file);
    return Response.json({ url });
  } catch (error) {
    console.error("Asset upload failed:", error);
    return Response.json({ error: "Upload failed" }, { status: 500 });
  }
}

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin-auth";
import { getPortfolioContent, savePortfolioContent } from "@/lib/blob-store";

export const dynamic = "force-dynamic";

const ContentSchema = z.object({
  profile: z.object({
    name: z.string().min(1),
    heroGreeting: z.string(),
    heroTitleFirst: z.string().min(1),
    heroTitleSecond: z.string(),
    heroSubtitle: z.string(),
    resumeUrl: z.string().min(1),
    email: z.string().email(),
    phone: z.string(),
    aboutRole: z.string(),
    aboutBio: z.string(),
    aboutHobbies: z.string(),
    social: z.object({
      github: z.string(),
      linkedin: z.string(),
      twitter: z.string(),
      instagram: z.string(),
    }),
  }),
  projects: z.array(
    z.object({
      id: z.string().min(1),
      title: z.string().min(1),
      category: z.string().min(1),
      description: z.string(),
      features: z.array(z.string()),
      src: z.string().min(1),
      screenshots: z.array(z.string()),
      live: z.string(),
      github: z.string(),
      frontendSkills: z.array(z.string()),
      backendSkills: z.array(z.string()),
      visible: z.boolean(),
    })
  ),
  experience: z.array(
    z.object({
      id: z.string().min(1),
      startDate: z.string(),
      endDate: z.string(),
      title: z.string().min(1),
      company: z.string().min(1),
      description: z.array(z.string()),
      skills: z.array(z.string()),
    })
  ),
  updatedAt: z.string().optional(),
});

export async function GET() {
  const denied = requireAdmin();
  if (denied) return denied;
  const content = await getPortfolioContent();
  return Response.json(content);
}

export async function PUT(req: Request) {
  const denied = requireAdmin();
  if (denied) return denied;

  try {
    const body = await req.json();
    const parsed = ContentSchema.safeParse(body);
    if (!parsed.success) {
      return Response.json(
        { error: parsed.error.issues[0]?.message || "Invalid content payload" },
        { status: 400 }
      );
    }

    const saved = await savePortfolioContent({
      ...parsed.data,
      updatedAt: new Date().toISOString(),
    });

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/projects");
    revalidatePath("/contact");

    return Response.json(saved);
  } catch (error) {
    console.error("Failed to save portfolio content:", error);
    return Response.json(
      { error: "Failed to save portfolio content" },
      { status: 500 }
    );
  }
}

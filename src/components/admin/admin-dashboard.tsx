"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  Briefcase,
  Check,
  Eye,
  EyeOff,
  FileText,
  FolderKanban,
  Loader2,
  LogOut,
  Mail,
  MailOpen,
  MessageSquare,
  Plus,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/ace-textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import type {
  ChatMessage,
  ContactMessage,
  PortfolioContent,
  PortfolioExperience,
  PortfolioProject,
} from "@/lib/portfolio-types";

interface AdminDashboardProps {
  initialContent: PortfolioContent;
  initialMessages: ContactMessage[];
  initialChatMessages: ChatMessage[];
}

function splitCommaList(value: string): string[] {
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function splitLineList(value: string): string[] {
  return value
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

export default function AdminDashboard({
  initialContent,
  initialMessages,
  initialChatMessages,
}: AdminDashboardProps) {
  const [content, setContent] = useState<PortfolioContent>(initialContent);
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [chatMessages, setChatMessages] =
    useState<ChatMessage[]>(initialChatMessages);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const { toast } = useToast();
  const router = useRouter();

  const unreadCount = messages.filter((m) => !m.read).length;

  const saveContent = async (nextContent: PortfolioContent = content) => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextContent),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save changes");
      }
      setContent(data);
      toast({
        title: "Saved",
        description: "Portfolio changes are now live.",
      });
      router.refresh();
    } catch (err) {
      toast({
        title: "Save failed",
        description: err instanceof Error ? err.message : "Unable to save",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleUpload = async (
    folder: "resume" | "projects",
    file: File,
    onUrl: (url: string) => void,
    key: string
  ) => {
    setUploadingKey(key);
    try {
      const formData = new FormData();
      formData.append("folder", folder);
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      onUrl(data.url);
      toast({
        title: "Uploaded",
        description: "File uploaded. Click Save Changes to publish it.",
      });
    } catch (err) {
      toast({
        title: "Upload failed",
        description: err instanceof Error ? err.message : "Upload failed",
        variant: "destructive",
      });
    } finally {
      setUploadingKey(null);
    }
  };

  const toggleMessageRead = async (msg: ContactMessage) => {
    try {
      const res = await fetch("/api/admin/messages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pathname: msg.pathname, read: !msg.read }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? data.message : m))
      );
    } catch (err) {
      toast({
        title: "Error",
        description: err instanceof Error ? err.message : "Update failed",
        variant: "destructive",
      });
    }
  };

  const removeMessage = async (msg: ContactMessage) => {
    try {
      const res = await fetch("/api/admin/messages", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pathname: msg.pathname }),
      });
      if (!res.ok) throw new Error("Delete failed");
      setMessages((prev) => prev.filter((m) => m.id !== msg.id));
      toast({ title: "Deleted", description: "Message removed." });
    } catch {
      toast({
        title: "Error",
        description: "Could not delete message.",
        variant: "destructive",
      });
    }
  };

  const removeChatMessage = async (msg: ChatMessage) => {
    try {
      const res = await fetch("/api/admin/chat", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pathname: msg.pathname }),
      });
      if (!res.ok) throw new Error("Delete failed");
      setChatMessages((prev) => prev.filter((m) => m.id !== msg.id));
      toast({ title: "Deleted", description: "#general message removed." });
    } catch {
      toast({
        title: "Error",
        description: "Could not delete chat message.",
        variant: "destructive",
      });
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  const updateProject = (index: number, patch: Partial<PortfolioProject>) => {
    setContent((prev) => {
      const projects = [...prev.projects];
      projects[index] = { ...projects[index], ...patch };
      return { ...prev, projects };
    });
  };

  const moveProject = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= content.projects.length) return;
    setContent((prev) => {
      const projects = [...prev.projects];
      const [item] = projects.splice(index, 1);
      projects.splice(target, 0, item);
      return { ...prev, projects };
    });
  };

  const addProject = () => {
    const newProject: PortfolioProject = {
      id: `project-${Date.now()}`,
      title: "New Project",
      category: "Web App",
      description: "Describe your project here.",
      features: ["Key feature 1"],
      src: "/assets/projects-screenshots/story-spark-ai/landing.png",
      screenshots: ["/assets/projects-screenshots/story-spark-ai/landing.png"],
      live: "https://",
      github: "https://github.com/Khushhalbansal/",
      frontendSkills: ["react", "nextjs", "tailwind"],
      backendSkills: ["node"],
      visible: true,
    };
    setContent((prev) => ({
      ...prev,
      projects: [newProject, ...prev.projects],
    }));
  };

  const addExperience = () => {
    const item: PortfolioExperience = {
      id: `exp-${Date.now()}`,
      startDate: "Jan 2026",
      endDate: "Present",
      title: "Software Developer",
      company: "Company Name",
      description: ["Built and shipped web applications."],
      skills: ["ts", "react", "nextjs"],
    };
    setContent((prev) => ({
      ...prev,
      experience: [item, ...prev.experience],
    }));
  };

  const updateExperience = (
    index: number,
    patch: Partial<PortfolioExperience>
  ) => {
    setContent((prev) => {
      const experience = [...prev.experience];
      experience[index] = { ...experience[index], ...patch };
      return { ...prev, experience };
    });
  };

  return (
    <div className="min-h-screen container mx-auto px-4 pt-24 pb-20 max-w-6xl font-sans text-zinc-100">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-800">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Portfolio Admin
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Manage inbox messages, projects, resume, profile, and experience
            dynamically.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            onClick={() => saveContent()}
            disabled={saving}
            className="gap-2"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {saving ? "Saving..." : "Save Changes"}
          </Button>
          <Button variant="outline" onClick={handleLogout} className="gap-2">
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </div>

      <Tabs defaultValue="messages" className="space-y-6">
        <TabsList className="bg-zinc-900 border border-zinc-800 flex flex-wrap h-auto gap-1 p-1">
          <TabsTrigger value="messages" className="gap-2">
            <Mail className="w-4 h-4" />
            Messages
            {unreadCount > 0 && (
              <Badge variant="secondary" className="ml-1">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="projects" className="gap-2">
            <FolderKanban className="w-4 h-4" />
            Projects ({content.projects.length})
          </TabsTrigger>
          <TabsTrigger value="profile" className="gap-2">
            <FileText className="w-4 h-4" />
            Resume &amp; Profile
          </TabsTrigger>
          <TabsTrigger value="experience" className="gap-2">
            <Briefcase className="w-4 h-4" />
            Experience ({content.experience.length})
          </TabsTrigger>
          <TabsTrigger value="chat" className="gap-2">
            <MessageSquare className="w-4 h-4" />
            #general ({chatMessages.length})
          </TabsTrigger>
        </TabsList>

        {/* ---------------- MESSAGES INBOX ---------------- */}
        <TabsContent value="messages" className="space-y-4">
          {messages.length === 0 ? (
            <Card className="bg-zinc-950/70 border-zinc-800">
              <CardContent className="py-12 text-center text-zinc-400">
                No contact messages yet. Messages submitted on your site appear
                here immediately.
              </CardContent>
            </Card>
          ) : (
            messages.map((msg) => (
              <Card
                key={msg.id}
                className={`bg-zinc-950/80 border-zinc-800 ${
                  !msg.read ? "border-l-4 border-l-purple-500" : ""
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        {msg.fullName}
                        {!msg.read && <Badge>New</Badge>}
                      </CardTitle>
                      <CardDescription className="mt-1">
                        <a
                          href={`mailto:${msg.email}`}
                          className="text-purple-400 hover:underline"
                        >
                          {msg.email}
                        </a>{" "}
                        · {new Date(msg.createdAt).toLocaleString()}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {msg.emailSent ? "Emailed via Resend" : "Inbox Only"}
                      </Badge>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => toggleMessageRead(msg)}
                        title={msg.read ? "Mark unread" : "Mark read"}
                      >
                        {msg.read ? (
                          <Mail className="w-4 h-4" />
                        ) : (
                          <MailOpen className="w-4 h-4" />
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => removeMessage(msg)}
                        title="Delete message"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap text-zinc-200 bg-zinc-900/70 p-4 rounded-lg border border-zinc-800">
                    {msg.message}
                  </p>
                  {msg.emailNote && !msg.emailSent && (
                    <p className="text-xs text-zinc-500 mt-2">
                      Note: {msg.emailNote}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        {/* ---------------- PROJECTS ---------------- */}
        <TabsContent value="projects" className="space-y-6">
          <div className="flex justify-between items-center">
            <p className="text-sm text-zinc-400">
              Add, edit, hide, or reorder projects displayed on your portfolio.
            </p>
            <Button onClick={addProject} variant="outline" className="gap-2">
              <Plus className="w-4 h-4" />
              Add Project
            </Button>
          </div>

          {content.projects.map((project, idx) => (
            <Card key={project.id} className="bg-zinc-950/80 border-zinc-800">
              <CardHeader className="pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                    <Badge variant={project.visible ? "default" : "secondary"}>
                      {project.visible ? "Visible" : "Hidden"}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => moveProject(idx, -1)}
                      disabled={idx === 0}
                    >
                      <ArrowUp className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => moveProject(idx, 1)}
                      disabled={idx === content.projects.length - 1}
                    >
                      <ArrowDown className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        updateProject(idx, { visible: !project.visible })
                      }
                      className="gap-1"
                    >
                      {project.visible ? (
                        <>
                          <EyeOff className="w-4 h-4" /> Hide
                        </>
                      ) : (
                        <>
                          <Eye className="w-4 h-4" /> Show
                        </>
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() =>
                        setContent((prev) => ({
                          ...prev,
                          projects: prev.projects.filter((_, i) => i !== idx),
                        }))
                      }
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input
                    value={project.title}
                    onChange={(e) =>
                      updateProject(idx, { title: e.target.value })
                    }
                    className="bg-zinc-900 border-zinc-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Input
                    value={project.category}
                    onChange={(e) =>
                      updateProject(idx, { category: e.target.value })
                    }
                    className="bg-zinc-900 border-zinc-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Live URL</Label>
                  <Input
                    value={project.live}
                    onChange={(e) =>
                      updateProject(idx, { live: e.target.value })
                    }
                    className="bg-zinc-900 border-zinc-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label>GitHub Repo URL</Label>
                  <Input
                    value={project.github}
                    onChange={(e) =>
                      updateProject(idx, { github: e.target.value })
                    }
                    className="bg-zinc-900 border-zinc-700"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Cover Image URL (or upload a screenshot)</Label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Input
                      value={project.src}
                      onChange={(e) =>
                        updateProject(idx, {
                          src: e.target.value,
                          screenshots: [e.target.value],
                        })
                      }
                      className="bg-zinc-900 border-zinc-700 flex-1"
                    />
                    <label className="inline-flex items-center justify-center px-3 py-2 rounded-md border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 cursor-pointer text-sm gap-2">
                      {uploadingKey === `proj-${project.id}` ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Upload className="w-4 h-4" />
                      )}
                      Upload Image
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/gif"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleUpload(
                              "projects",
                              file,
                              (url) =>
                                updateProject(idx, {
                                  src: url,
                                  screenshots: [url],
                                }),
                              `proj-${project.id}`
                            );
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Description</Label>
                  <Textarea
                    rows={3}
                    value={project.description}
                    onChange={(e) =>
                      updateProject(idx, { description: e.target.value })
                    }
                    className="bg-zinc-900 border-zinc-700"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Key Features (one per line)</Label>
                  <Textarea
                    rows={3}
                    value={project.features.join("\n")}
                    onChange={(e) =>
                      updateProject(idx, {
                        features: splitLineList(e.target.value),
                      })
                    }
                    className="bg-zinc-900 border-zinc-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label>
                    Frontend Skills (comma-separated: react, nextjs, ts,
                    tailwind, vue, chakra, shadcn, spline, framerMotion)
                  </Label>
                  <Input
                    value={project.frontendSkills.join(", ")}
                    onChange={(e) =>
                      updateProject(idx, {
                        frontendSkills: splitCommaList(e.target.value),
                      })
                    }
                    className="bg-zinc-900 border-zinc-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label>
                    Backend Skills (comma-separated: node, express, postgres,
                    mongo, firebase, supabase, prisma, docker, python)
                  </Label>
                  <Input
                    value={project.backendSkills.join(", ")}
                    onChange={(e) =>
                      updateProject(idx, {
                        backendSkills: splitCommaList(e.target.value),
                      })
                    }
                    className="bg-zinc-900 border-zinc-700"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* ---------------- RESUME & PROFILE ---------------- */}
        <TabsContent value="profile" className="space-y-6">
          <Card className="bg-zinc-950/80 border-zinc-800">
            <CardHeader>
              <CardTitle>Resume &amp; Hero Section</CardTitle>
              <CardDescription>
                Update your resume link (or upload a PDF directly) and hero
                headline.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2 md:col-span-2">
                <Label>Resume URL (Google Drive link or uploaded PDF)</Label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input
                    value={content.profile.resumeUrl}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, resumeUrl: e.target.value },
                      }))
                    }
                    className="bg-zinc-900 border-zinc-700 flex-1"
                  />
                  <label className="inline-flex items-center justify-center px-3 py-2 rounded-md border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 cursor-pointer text-sm gap-2">
                    {uploadingKey === "resume" ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Upload className="w-4 h-4" />
                    )}
                    Upload PDF
                    <input
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          handleUpload(
                            "resume",
                            file,
                            (url) =>
                              setContent((prev) => ({
                                ...prev,
                                profile: { ...prev.profile, resumeUrl: url },
                              })),
                            "resume"
                          );
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Display Name</Label>
                <Input
                  value={content.profile.name}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, name: e.target.value },
                    }))
                  }
                  className="bg-zinc-900 border-zinc-700"
                />
              </div>
              <div className="space-y-2">
                <Label>Hero Greeting</Label>
                <Input
                  value={content.profile.heroGreeting}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        heroGreeting: e.target.value,
                      },
                    }))
                  }
                  className="bg-zinc-900 border-zinc-700"
                />
              </div>
              <div className="space-y-2">
                <Label>Hero Big Line 1</Label>
                <Input
                  value={content.profile.heroTitleFirst}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        heroTitleFirst: e.target.value,
                      },
                    }))
                  }
                  className="bg-zinc-900 border-zinc-700"
                />
              </div>
              <div className="space-y-2">
                <Label>Hero Big Line 2</Label>
                <Input
                  value={content.profile.heroTitleSecond}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        heroTitleSecond: e.target.value,
                      },
                    }))
                  }
                  className="bg-zinc-900 border-zinc-700"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Hero Subtitle / Role</Label>
                <Input
                  value={content.profile.heroSubtitle}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        heroSubtitle: e.target.value,
                      },
                    }))
                  }
                  className="bg-zinc-900 border-zinc-700"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-950/80 border-zinc-800">
            <CardHeader>
              <CardTitle>Contact, Socials &amp; About Page</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Contact Email (receives form emails too)</Label>
                <Input
                  type="email"
                  value={content.profile.email}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, email: e.target.value },
                    }))
                  }
                  className="bg-zinc-900 border-zinc-700"
                />
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input
                  value={content.profile.phone}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, phone: e.target.value },
                    }))
                  }
                  className="bg-zinc-900 border-zinc-700"
                />
              </div>
              <div className="space-y-2">
                <Label>GitHub URL</Label>
                <Input
                  value={content.profile.social.github}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        social: {
                          ...prev.profile.social,
                          github: e.target.value,
                        },
                      },
                    }))
                  }
                  className="bg-zinc-900 border-zinc-700"
                />
              </div>
              <div className="space-y-2">
                <Label>LinkedIn URL</Label>
                <Input
                  value={content.profile.social.linkedin}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        social: {
                          ...prev.profile.social,
                          linkedin: e.target.value,
                        },
                      },
                    }))
                  }
                  className="bg-zinc-900 border-zinc-700"
                />
              </div>
              <div className="space-y-2">
                <Label>Twitter / X URL</Label>
                <Input
                  value={content.profile.social.twitter}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        social: {
                          ...prev.profile.social,
                          twitter: e.target.value,
                        },
                      },
                    }))
                  }
                  className="bg-zinc-900 border-zinc-700"
                />
              </div>
              <div className="space-y-2">
                <Label>Instagram URL</Label>
                <Input
                  value={content.profile.social.instagram}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        social: {
                          ...prev.profile.social,
                          instagram: e.target.value,
                        },
                      },
                    }))
                  }
                  className="bg-zinc-900 border-zinc-700"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>About Role Tag</Label>
                <Input
                  value={content.profile.aboutRole}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, aboutRole: e.target.value },
                    }))
                  }
                  className="bg-zinc-900 border-zinc-700"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>About Bio</Label>
                <Textarea
                  rows={3}
                  value={content.profile.aboutBio}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, aboutBio: e.target.value },
                    }))
                  }
                  className="bg-zinc-900 border-zinc-700"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>About Interests &amp; Hobbies</Label>
                <Textarea
                  rows={2}
                  value={content.profile.aboutHobbies}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        aboutHobbies: e.target.value,
                      },
                    }))
                  }
                  className="bg-zinc-900 border-zinc-700"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------------- EXPERIENCE ---------------- */}
        <TabsContent value="experience" className="space-y-6">
          <div className="flex justify-between items-center">
            <p className="text-sm text-zinc-400">
              Manage your work &amp; internship experience cards.
            </p>
            <Button onClick={addExperience} variant="outline" className="gap-2">
              <Plus className="w-4 h-4" />
              Add Experience
            </Button>
          </div>

          {content.experience.map((exp, idx) => (
            <Card key={exp.id} className="bg-zinc-950/80 border-zinc-800">
              <CardHeader className="pb-3 flex flex-row items-center justify-between">
                <CardTitle className="text-lg">
                  {exp.title} · {exp.company}
                </CardTitle>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() =>
                    setContent((prev) => ({
                      ...prev,
                      experience: prev.experience.filter((_, i) => i !== idx),
                    }))
                  }
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Role / Title</Label>
                  <Input
                    value={exp.title}
                    onChange={(e) =>
                      updateExperience(idx, { title: e.target.value })
                    }
                    className="bg-zinc-900 border-zinc-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Company</Label>
                  <Input
                    value={exp.company}
                    onChange={(e) =>
                      updateExperience(idx, { company: e.target.value })
                    }
                    className="bg-zinc-900 border-zinc-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input
                    value={exp.startDate}
                    onChange={(e) =>
                      updateExperience(idx, { startDate: e.target.value })
                    }
                    className="bg-zinc-900 border-zinc-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    value={exp.endDate}
                    onChange={(e) =>
                      updateExperience(idx, { endDate: e.target.value })
                    }
                    className="bg-zinc-900 border-zinc-700"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Bullet Points (one per line)</Label>
                  <Textarea
                    rows={4}
                    value={exp.description.join("\n")}
                    onChange={(e) =>
                      updateExperience(idx, {
                        description: splitLineList(e.target.value),
                      })
                    }
                    className="bg-zinc-900 border-zinc-700"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>
                    Skill Keys (comma-separated, e.g. html, css, js, react,
                    tailwind, nodejs, git, github, PYTHON)
                  </Label>
                  <Input
                    value={exp.skills.join(", ")}
                    onChange={(e) =>
                      updateExperience(idx, {
                        skills: splitCommaList(e.target.value),
                      })
                    }
                    className="bg-zinc-900 border-zinc-700"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* ---------------- #GENERAL CHAT MODERATION ---------------- */}
        <TabsContent value="chat" className="space-y-4">
          {chatMessages.length === 0 ? (
            <Card className="bg-zinc-950/70 border-zinc-800">
              <CardContent className="py-12 text-center text-zinc-400">
                No messages in #general discussion room yet.
              </CardContent>
            </Card>
          ) : (
            [...chatMessages].reverse().map((msg) => (
              <Card key={msg.id} className="bg-zinc-950/80 border-zinc-800">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <CardTitle className="text-base">
                        {msg.flag} {msg.username}
                      </CardTitle>
                      <CardDescription className="text-xs">
                        {new Date(msg.createdAt).toLocaleString()}
                      </CardDescription>
                    </div>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => removeChatMessage(msg)}
                      title="Delete chat message"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-zinc-200 whitespace-pre-wrap">
                    {msg.content}
                  </p>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>

      <div className="mt-8 flex items-center justify-between text-xs text-zinc-500">
        <span className="flex items-center gap-1">
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          Protected by server-side signed session cookie
        </span>
        <span>Last saved: {new Date(content.updatedAt).toLocaleString()}</span>
      </div>
    </div>
  );
}

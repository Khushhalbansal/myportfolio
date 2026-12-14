import type { Metadata } from "next";
import React from "react";
import AdminDashboard from "@/components/admin/admin-dashboard";
import AdminLogin from "@/components/admin/admin-login";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getPortfolioContent,
  listChatMessages,
  listContactMessages,
} from "@/lib/blob-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin | Khushhal Bansal Portfolio",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const authenticated = isAdminAuthenticated();
  if (!authenticated) {
    return <AdminLogin />;
  }

  const [content, messages, chatMessages] = await Promise.all([
    getPortfolioContent(),
    listContactMessages(),
    listChatMessages(100),
  ]);

  return (
    <AdminDashboard
      initialContent={content}
      initialMessages={messages}
      initialChatMessages={chatMessages}
    />
  );
}

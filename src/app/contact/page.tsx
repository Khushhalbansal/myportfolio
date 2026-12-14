import React from "react";
import ContactForm from "@/components/ContactForm";
import { getPortfolioContent } from "@/lib/blob-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact Khushhal Bansal (Khushhal Kumar Bansal) | Portfolio",
  description:
    "Get in touch with Khushhal Bansal (Khushhal Kumar Bansal) for full stack web development, collaborations, and internships.",
  alternates: {
    canonical: "/contact",
  },
};

export default async function ContactPage() {
  const { profile } = await getPortfolioContent();

  return (
    <section className="min-h-screen pt-28 pb-16 px-4 mx-auto max-w-screen-md">
      <div className="rounded-2xl border border-zinc-800 bg-black/50 backdrop-blur-md p-6 md:p-10">
        <h1 className="mb-3 text-4xl tracking-tight font-extrabold text-zinc-100">
          Contact Me
        </h1>
        <p className="mb-8 text-sm text-zinc-400">
          Reach me directly at{" "}
          <a
            href={`mailto:${profile.email}`}
            className="text-zinc-200 underline underline-offset-4"
          >
            {profile.email}
          </a>{" "}
          or send a message below.
        </p>
        <ContactForm />
      </div>
    </section>
  );
}

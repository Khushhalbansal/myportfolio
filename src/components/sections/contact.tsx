"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = ({ email = config.email }: { email?: string }) => {
  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-7xl mx-auto py-16 md:py-0 pb-24">
      <SectionHeader
        id="contact"
        className="static top-0 mb-8 md:mb-14"
        title={
          <>
            LET&apos;S WORK <br />
            TOGETHER
          </>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-2 z-10 mx-4">
        <Card className="w-full bg-white/85 dark:bg-black/80 backdrop-blur-md rounded-xl mt-6 md:mt-20">
          <CardHeader>
            <CardTitle className="text-4xl">Contact Form</CardTitle>
            <CardDescription>
              Please contact me directly at{" "}
              <a
                target="_blank"
                href={`mailto:${email}`}
                className="text-gray-200 cursor-can-hover rounded-lg"
              >
                {email.replace(/@/g, "(at)")}
              </a>{" "}
              or drop your info here.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;

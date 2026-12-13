import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ProjectInquiryForm } from "@/components/contact/ProjectInquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact SHIVORA Technologies to discuss website development, AI automation, custom software, dashboards, or system integrations.",
};

export default function ContactPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Context Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A855F7]">
              Contact Us
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
              Let&apos;s discuss your business technology goals.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              Submit your inquiry using the project brief form. Every request is
              validated and stored securely so we can prepare a focused
              discovery conversation.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-white/10 bg-[#130B24] p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#A855F7]"
                  aria-hidden="true"
                />
                <div className="text-sm">
                  <p className="font-semibold text-[#F8FAFC]">
                    Direct Inquiry Persistence
                  </p>
                  <p className="mt-1 text-slate-400">
                    Submissions receive an immediate tracking reference ID and
                    are saved directly in our inquiry database.
                  </p>
                </div>
              </div>

              {siteConfig.contact.email && (
                <div className="flex items-start gap-3 border-t border-white/10 pt-4">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F472B6]"
                    aria-hidden="true"
                  />
                  <div className="text-sm">
                    <p className="font-semibold text-[#F8FAFC]">Email</p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-slate-300 hover:text-[#A855F7]"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>
              )}

              {siteConfig.contact.whatsappNumber && (
                <div className="flex items-start gap-3 border-t border-white/10 pt-4">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#A855F7]"
                    aria-hidden="true"
                  />
                  <div className="text-sm">
                    <p className="font-semibold text-[#F8FAFC]">WhatsApp</p>
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-300 hover:text-[#A855F7]"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-white/10 bg-[#130B24] p-8 text-sm text-slate-400">
                  Loading project inquiry form...
                </div>
              }
            >
              <ProjectInquiryForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}

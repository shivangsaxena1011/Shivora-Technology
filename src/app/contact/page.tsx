import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a website, dashboard, custom software, or automation project with SHIVORA Technologies.",
};

export default function ContactPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Context Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#72E4C3]">
              Start a Project
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F4F7FA] sm:text-5xl">
              Let&apos;s discuss what your business needs next.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A0AAB9]">
              Share your business details, service interest, and goals. We will
              prepare a clear discovery conversation—never generic sales
              scripts.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-white/10 bg-[#101725] p-6">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#72E4C3]"
                  aria-hidden="true"
                />
                <div className="text-sm">
                  <p className="font-semibold text-[#F4F7FA]">Base Location</p>
                  <p className="text-[#A0AAB9]">{siteConfig.location.display}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#72E4C3]"
                  aria-hidden="true"
                />
                <div className="text-sm">
                  <p className="font-semibold text-[#F4F7FA]">Direct Email</p>
                  <p className="text-[#A0AAB9]">
                    {siteConfig.contact.email ||
                      "Configurable via NEXT_PUBLIC_CONTACT_EMAIL"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#72E4C3]"
                  aria-hidden="true"
                />
                <div className="text-sm">
                  <p className="font-semibold text-[#F4F7FA]">
                    WhatsApp / Phone
                  </p>
                  <p className="text-[#A0AAB9]">
                    {siteConfig.contact.phoneDisplay ||
                      "Configurable via NEXT_PUBLIC_WHATSAPP_NUMBER"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-white/10 bg-[#101725] p-8 text-sm text-[#A0AAB9]">
                  Loading enquiry form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}

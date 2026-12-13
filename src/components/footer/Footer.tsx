import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ShivoraLogo } from "@/components/common/ShivoraLogo";

function SocialIcon({ kind }: { kind: "linkedin" | "instagram" | "github" }) {
  if (kind === "linkedin") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  if (kind === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#080B16]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <ShivoraLogo showSubLabel />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A0AAB9]">
              {siteConfig.tagline} {siteConfig.secondaryTagline}.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-xs text-[#A0AAB9]">
              <MapPin className="h-3.5 w-3.5 text-[#72E4C3]" aria-hidden="true" />
              <span>{siteConfig.location.display}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-[0.18em] text-[#F4F7FA]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#A0AAB9] transition-colors hover:text-[#72E4C3]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Social */}
          <div className="md:col-span-4">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-[0.18em] text-[#F4F7FA]">
              Legal & Connect
            </h2>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#A0AAB9] transition-colors hover:text-[#72E4C3]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#A0AAB9]">
                Social Channels
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {siteConfig.socialLinks.map((social) => {
                  if (!social.href) {
                    return (
                      <span
                        key={social.key}
                        title={`${social.label} URL configurable in site settings`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#101725] px-3 py-1.5 text-xs text-[#A0AAB9]/70"
                      >
                        <SocialIcon kind={social.key} />
                        <span>{social.label}</span>
                      </span>
                    );
                  }
                  return (
                    <a
                      key={social.key}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#101725] px-3 py-1.5 text-xs text-[#F4F7FA] transition-colors hover:border-[#72E4C3]/50 hover:text-[#72E4C3]"
                    >
                      <SocialIcon kind={social.key} />
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A0AAB9] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.name}. {siteConfig.ecosystemNote}
          </p>
          <p className="text-[#A0AAB9]/80">
            Serving businesses in Bhopal, Madhya Pradesh &amp; across India.
          </p>
        </div>
      </div>
    </footer>
  );
}

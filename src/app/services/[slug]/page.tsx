import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { getServiceBySlug, servicesData } from "@/config/services";

interface ServiceDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.summary,
    openGraph: {
      title: `${service.title} | SHIVORA Technologies`,
      description: service.summary,
    },
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400 transition-colors hover:text-[#A855F7]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to All Services</span>
        </Link>

        <div className="mt-6">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F472B6]">
            Service {service.code}
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-3 text-lg text-[#A855F7]">{service.tagline}</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            {service.summary}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#130B24] p-6 sm:p-8">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F8FAFC]">
              What We Build &amp; Deliver
            </h2>
            <ul className="mt-4 space-y-2.5">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-slate-200"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#A855F7]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#130B24] p-6 sm:p-8">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F8FAFC]">
              Business Benefits
            </h2>
            <ul className="mt-4 space-y-2.5">
              {service.businessBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm text-slate-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F472B6]"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#130B24] p-6">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F8FAFC]">
              Common Use Cases
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {service.useCases.map((uc) => (
                <li key={uc} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A855F7]" />
                  <span>{uc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#130B24] p-6">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F8FAFC]">
              Ideal For
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {service.idealFor.map((target) => (
                <li key={target} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F472B6]" />
                  <span>{target}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#A855F7]/30 bg-[#1A0F2E]/60 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F8FAFC]">
              Ready to build your {service.shortTitle} solution?
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Share your requirements and our team will prepare a tailored
              roadmap.
            </p>
          </div>
          <Link
            href={`/start-your-project?service=${encodeURIComponent(service.title)}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#EC4899] px-5 py-3 text-xs font-semibold text-white"
          >
            <span>Start Your Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import type { ProjectConcept } from "@/types";

interface ConceptPreviewProps {
  type: ProjectConcept["previewType"];
}

export function ConceptPreview({ type }: ConceptPreviewProps) {
  if (type === "eduflow") {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-white/10 bg-[#080B16] p-4 select-none">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#72E4C3]" />
            <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-wider text-[#F4F7FA]">
              EDUFLOW ACADEMY
            </span>
          </div>
          <span className="rounded border border-[#72E4C3]/30 bg-[#72E4C3]/10 px-2 py-0.5 text-[10px] font-medium text-[#72E4C3]">
            ADMISSIONS OPEN
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          <div className="col-span-2 rounded-lg border border-white/10 bg-[#101725] p-3">
            <div className="text-[10px] uppercase tracking-wider text-[#C3A5FF]">
              Batch Explorer
            </div>
            <div className="mt-1 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold text-[#F4F7FA]">
              Foundation &amp; Target Batches
            </div>
            <div className="mt-2.5 flex gap-1.5">
              <span className="rounded bg-[#141E2C] px-2 py-0.5 text-[9px] text-[#A0AAB9]">
                Morning 7:30 AM
              </span>
              <span className="rounded bg-[#141E2C] px-2 py-0.5 text-[9px] text-[#72E4C3]">
                Evening 4:30 PM
              </span>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#141E2C] p-2.5">
            <span className="text-[9px] text-[#A0AAB9]">Enquiry Flow</span>
            <div className="space-y-1.5">
              <div className="h-2 w-full rounded bg-white/10" />
              <div className="h-2 w-4/5 rounded bg-white/10" />
              <div className="mt-2 h-5 w-full rounded bg-[#72E4C3]/80" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "stockpilot") {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-white/10 bg-[#080B16] p-4 select-none">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-wider text-[#F4F7FA]">
            STOCKPILOT &bull; OPS
          </span>
          <span className="rounded border border-[#C3A5FF]/30 bg-[#C3A5FF]/10 px-2 py-0.5 text-[10px] font-medium text-[#C3A5FF]">
            CSV SYNC READY
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-white/10 bg-[#101725] p-2.5">
            <div className="text-[9px] text-[#A0AAB9]">Active SKUs</div>
            <div className="mt-1 font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#F4F7FA]">
              Catalog
            </div>
            <div className="mt-1 h-1 w-full rounded bg-[#72E4C3]/40" />
          </div>
          <div className="rounded-lg border border-white/10 bg-[#101725] p-2.5">
            <div className="text-[9px] text-[#A0AAB9]">Reorder Alerts</div>
            <div className="mt-1 font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#C3A5FF]">
              Threshold
            </div>
            <div className="mt-1 h-1 w-2/3 rounded bg-[#C3A5FF]/60" />
          </div>
          <div className="rounded-lg border border-white/10 bg-[#101725] p-2.5">
            <div className="text-[9px] text-[#A0AAB9]">Daily Flow</div>
            <div className="mt-2 flex items-end gap-1">
              <span className="h-3 w-2 rounded-t bg-[#72E4C3]/40" />
              <span className="h-5 w-2 rounded-t bg-[#72E4C3]/65" />
              <span className="h-4 w-2 rounded-t bg-[#C3A5FF]/60" />
              <span className="h-6 w-2 rounded-t bg-[#72E4C3]" />
            </div>
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-between rounded-lg border border-white/10 bg-[#141E2C]/80 px-3 py-2 text-[10px] text-[#A0AAB9]">
          <span>SKU-104 &bull; Warehouse A</span>
          <span className="text-[#72E4C3]">Healthy Stock</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-xl border border-white/10 bg-[#080B16] p-4 select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-[0.18em] text-[#F4F7FA]">
          TABLECRAFT
        </span>
        <span className="text-[10px] uppercase tracking-widest text-[#72E4C3]">
          Reserve &amp; Menu
        </span>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-2.5">
        <div className="col-span-3 rounded-lg border border-white/10 bg-[#101725] p-3">
          <p className="text-[9px] uppercase tracking-widest text-[#C3A5FF]">
            Curated Kitchen
          </p>
          <p className="mt-1 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold text-[#F4F7FA]">
            Direct Table &amp; Catering Enquiries
          </p>
          <div className="mt-3 space-y-1.5 text-[10px] text-[#A0AAB9]">
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span>Signature Tasting</span>
              <span className="text-[#72E4C3]">Menu</span>
            </div>
            <div className="flex justify-between">
              <span>Private Dining</span>
              <span className="text-[#F4F7FA]">Enquire</span>
            </div>
          </div>
        </div>
        <div className="col-span-2 flex flex-col justify-between rounded-lg border border-[#72E4C3]/25 bg-[#141E2C] p-3">
          <span className="text-[9px] uppercase tracking-wider text-[#A0AAB9]">
            Table Request
          </span>
          <div className="space-y-1.5">
            <div className="rounded bg-[#080B16] px-2 py-1 text-[9px] text-[#F4F7FA]">
              4 Guests &bull; 8:00 PM
            </div>
            <div className="rounded bg-[#72E4C3] py-1 text-center text-[9px] font-semibold text-[#080B16]">
              Send Enquiry
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

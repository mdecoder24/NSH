"use client";

import { useState } from "react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { cn } from "@/lib/cn";

const options = [
  { value: "enquiry", label: "General enquiry" },
  { value: "partner", label: "Partnership request" },
] as const;

/** One contact page, two destinations: enquiries or partner_requests. */
export function ContactForms() {
  const [mode, setMode] = useState<"enquiry" | "partner">("enquiry");
  return (
    <>
      <div
        role="group"
        aria-label="Form type"
        className="mb-6 grid grid-cols-2 rounded-control border border-edge p-1 sm:w-fit"
      >
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={mode === o.value}
            onClick={() => setMode(o.value)}
            className={cn(
              "min-h-11 rounded-control px-4 font-semibold transition sm:px-6",
              mode === o.value
                ? "bg-primary text-canvas"
                : "text-ink hover:bg-mist",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
      <div hidden={mode !== "enquiry"}>
        <EnquiryForm />
      </div>
      <div hidden={mode !== "partner"}>
        <PartnerForm />
      </div>
    </>
  );
}

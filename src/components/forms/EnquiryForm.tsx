"use client";

import { useEffect } from "react";
import { submitEnquiry } from "@/app/actions/submit-enquiry";
import { ConsentField } from "@/components/forms/ConsentField";
import { FormField } from "@/components/forms/FormField";
import { FormShell } from "@/components/forms/FormShell";
import { FormSuccess } from "@/components/forms/FormSuccess";
import { useLeadForm } from "@/components/forms/useLeadForm";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { interests } from "@/config/interests";
import { enquirySchema } from "@/lib/schemas/enquiry";

type Values = {
  full_name: string;
  organisation: string;
  email: string;
  phone: string;
  role: string;
  interests: string[];
  message: string;
  source_page: string;
  consent: boolean;
};

const defaults: Values = {
  full_name: "",
  organisation: "",
  email: "",
  phone: "",
  role: "",
  interests: [],
  message: "",
  source_page: "/contact",
  consent: false,
};

export function EnquiryForm() {
  const { form, ...shell } = useLeadForm<Values>(
    enquirySchema,
    submitEnquiry,
    defaults,
  );
  const {
    register,
    setValue,
    formState: { errors },
  } = form;

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("interest");
    if (interests.some((i) => i.value === wanted))
      setValue("interests", [wanted as string]);
  }, [setValue]);

  if (shell.state?.ok) return <FormSuccess />;

  return (
    <FormShell
      {...shell}
      label="Enquiry"
      submitLabel="Submit Your Enquiry"
      errorCount={Object.keys(errors).length}
    >
      <FormField
        id="enq-name"
        label="Full Name"
        error={errors.full_name?.message}
      >
        {(a) => <Input {...a} autoComplete="name" {...register("full_name")} />}
      </FormField>
      <FormField
        id="enq-org"
        label="Organisation / Institution"
        optional
        error={errors.organisation?.message}
      >
        {(a) => (
          <Input
            {...a}
            autoComplete="organization"
            {...register("organisation")}
          />
        )}
      </FormField>
      <FormField
        id="enq-email"
        label="Email Address"
        error={errors.email?.message}
      >
        {(a) => (
          <Input
            {...a}
            type="email"
            autoComplete="email"
            {...register("email")}
          />
        )}
      </FormField>
      <FormField
        id="enq-phone"
        label="Phone Number"
        error={errors.phone?.message}
      >
        {(a) => (
          <Input {...a} type="tel" autoComplete="tel" {...register("phone")} />
        )}
      </FormField>
      <FormField
        id="enq-role"
        label="Your Role / Profession"
        className="sm:col-span-2"
        error={errors.role?.message}
      >
        {(a) => (
          <Input
            {...a}
            autoComplete="organization-title"
            {...register("role")}
          />
        )}
      </FormField>
      <fieldset
        className="sm:col-span-2"
        aria-describedby={errors.interests ? "enq-interests-error" : undefined}
      >
        <legend className="mb-2 font-semibold text-ink">
          I am interested in:
        </legend>
        <div className="grid gap-x-6 sm:grid-cols-2">
          {interests.map((i) => (
            <Checkbox
              key={i.value}
              id={`enq-interest-${i.value}`}
              label={i.label}
              value={i.value}
              {...register("interests")}
            />
          ))}
        </div>
        {errors.interests ? (
          <p
            id="enq-interests-error"
            className="mt-1 text-small font-medium text-danger"
          >
            {errors.interests.message}
          </p>
        ) : null}
      </fieldset>
      <FormField
        id="enq-message"
        label="Tell us how we can work together."
        className="sm:col-span-2"
        error={errors.message?.message}
      >
        {(a) => <Textarea {...a} {...register("message")} />}
      </FormField>
      <input type="hidden" {...register("source_page")} />
      <div className="sm:col-span-2">
        <ConsentField
          id="enq-consent"
          error={errors.consent?.message}
          registration={register("consent")}
        />
      </div>
    </FormShell>
  );
}

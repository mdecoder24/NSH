"use client";

import { useEffect } from "react";
import { submitMembership } from "@/app/actions/submit-membership";
import { ConsentField } from "@/components/forms/ConsentField";
import { FormField } from "@/components/forms/FormField";
import { FormShell } from "@/components/forms/FormShell";
import { FormSuccess } from "@/components/forms/FormSuccess";
import { useLeadForm } from "@/components/forms/useLeadForm";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { membershipTypes } from "@/config/membership";
import { membershipSchema } from "@/lib/schemas/membership";

type Values = {
  full_name: string;
  email: string;
  phone: string;
  membership_type: string;
  profession: string;
  city: string;
  interests: string;
  message: string;
  consent: boolean;
};

const defaults: Values = {
  full_name: "",
  email: "",
  phone: "",
  membership_type: "",
  profession: "",
  city: "",
  interests: "",
  message: "",
  consent: false,
};

export function MembershipForm() {
  const { form, ...shell } = useLeadForm<Values>(
    membershipSchema,
    submitMembership,
    defaults,
  );
  const {
    register,
    setValue,
    formState: { errors },
  } = form;

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("type");
    if (membershipTypes.some((m) => m.value === wanted))
      setValue("membership_type", wanted as string);
  }, [setValue]);

  if (shell.state?.ok) return <FormSuccess />;

  return (
    <FormShell
      {...shell}
      label="SkillUp Circle membership interest"
      submitLabel="Join SkillUp Circle"
      errorCount={Object.keys(errors).length}
    >
      <fieldset
        className="sm:col-span-2"
        aria-describedby={errors.membership_type ? "mem-type-error" : undefined}
      >
        <legend className="mb-3 font-semibold text-ink">Membership</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {membershipTypes.map((m) => (
            <label
              key={m.value}
              className="flex min-h-12 cursor-pointer items-center gap-3 rounded-control border border-edge px-4 py-3 font-medium text-ink hover:border-ink has-checked:border-primary has-checked:ring-1 has-checked:ring-primary"
            >
              <input
                type="radio"
                value={m.value}
                className="size-5 rounded-full accent-primary focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary focus-visible:outline-none"
                {...register("membership_type")}
              />
              {m.label}
            </label>
          ))}
        </div>
        {errors.membership_type ? (
          <p
            id="mem-type-error"
            className="mt-1.5 text-small font-medium text-danger"
          >
            {errors.membership_type.message}
          </p>
        ) : null}
      </fieldset>
      <FormField
        id="mem-name"
        label="Full Name"
        error={errors.full_name?.message}
      >
        {(a) => <Input {...a} autoComplete="name" {...register("full_name")} />}
      </FormField>
      <FormField
        id="mem-email"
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
        id="mem-phone"
        label="Phone Number"
        error={errors.phone?.message}
      >
        {(a) => (
          <Input {...a} type="tel" autoComplete="tel" {...register("phone")} />
        )}
      </FormField>
      <FormField id="mem-city" label="City" error={errors.city?.message}>
        {(a) => (
          <Input {...a} autoComplete="address-level2" {...register("city")} />
        )}
      </FormField>
      <FormField
        id="mem-prof"
        label="Your Role / Profession"
        className="sm:col-span-2"
        error={errors.profession?.message}
      >
        {(a) => (
          <Input
            {...a}
            autoComplete="organization-title"
            {...register("profession")}
          />
        )}
      </FormField>
      <FormField
        id="mem-interests"
        label="Interests"
        optional
        hint="Separate interests with commas."
        className="sm:col-span-2"
        error={errors.interests?.message}
      >
        {(a) => <Input {...a} {...register("interests")} />}
      </FormField>
      <FormField
        id="mem-message"
        label="Message"
        optional
        className="sm:col-span-2"
        error={errors.message?.message}
      >
        {(a) => <Textarea {...a} {...register("message")} />}
      </FormField>
      <div className="sm:col-span-2">
        <ConsentField
          id="mem-consent"
          error={errors.consent?.message}
          registration={register("consent")}
        />
      </div>
    </FormShell>
  );
}

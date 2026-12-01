"use client";

import { submitMentor } from "@/app/actions/submit-mentor";
import { ConsentField } from "@/components/forms/ConsentField";
import { FormField } from "@/components/forms/FormField";
import { FormShell } from "@/components/forms/FormShell";
import { FormSuccess } from "@/components/forms/FormSuccess";
import { useLeadForm } from "@/components/forms/useLeadForm";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { mentoringModes } from "@/config/forms";
import { mentorSchema } from "@/lib/schemas/mentor";

type Values = {
  full_name: string;
  email: string;
  phone: string;
  linkedin_url: string;
  current_role: string;
  organisation: string;
  expertise: string;
  experience_years: string;
  mentoring_mode: string;
  city: string;
  bio: string;
  consent: boolean;
};

const defaults: Values = {
  full_name: "",
  email: "",
  phone: "",
  linkedin_url: "",
  current_role: "",
  organisation: "",
  expertise: "",
  experience_years: "",
  mentoring_mode: "",
  city: "",
  bio: "",
  consent: false,
};

export function MentorForm() {
  const { form, ...shell } = useLeadForm<Values>(
    mentorSchema,
    submitMentor,
    defaults,
  );
  const {
    register,
    formState: { errors },
  } = form;

  if (shell.state?.ok) return <FormSuccess />;

  return (
    <FormShell
      {...shell}
      label="Mentor application"
      submitLabel="Join Our Mentor Network"
      errorCount={Object.keys(errors).length}
    >
      <FormField
        id="men-name"
        label="Full Name"
        error={errors.full_name?.message}
      >
        {(a) => <Input {...a} autoComplete="name" {...register("full_name")} />}
      </FormField>
      <FormField
        id="men-email"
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
        id="men-phone"
        label="Phone Number"
        error={errors.phone?.message}
      >
        {(a) => (
          <Input {...a} type="tel" autoComplete="tel" {...register("phone")} />
        )}
      </FormField>
      <FormField id="men-city" label="City" error={errors.city?.message}>
        {(a) => (
          <Input {...a} autoComplete="address-level2" {...register("city")} />
        )}
      </FormField>
      <FormField
        id="men-role"
        label="Your Role / Profession"
        error={errors.current_role?.message}
      >
        {(a) => (
          <Input
            {...a}
            autoComplete="organization-title"
            {...register("current_role")}
          />
        )}
      </FormField>
      <FormField
        id="men-org"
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
        id="men-exp"
        label="Years of experience"
        error={errors.experience_years?.message}
      >
        {(a) => (
          <Input
            {...a}
            type="number"
            inputMode="numeric"
            min={0}
            max={60}
            {...register("experience_years")}
          />
        )}
      </FormField>
      <FormField
        id="men-mode"
        label="Mentoring mode"
        error={errors.mentoring_mode?.message}
      >
        {(a) => (
          <Select {...a} {...register("mentoring_mode")}>
            <option value="">Choose one</option>
            {mentoringModes.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        )}
      </FormField>
      <FormField
        id="men-expertise"
        label="Areas of expertise"
        hint="Separate areas with commas."
        className="sm:col-span-2"
        error={errors.expertise?.message}
      >
        {(a) => <Input {...a} {...register("expertise")} />}
      </FormField>
      <FormField
        id="men-linkedin"
        label="LinkedIn profile link"
        optional
        className="sm:col-span-2"
        error={errors.linkedin_url?.message}
      >
        {(a) => <Input {...a} type="url" {...register("linkedin_url")} />}
      </FormField>
      <FormField
        id="men-bio"
        label="Your professional journey"
        className="sm:col-span-2"
        error={errors.bio?.message}
      >
        {(a) => <Textarea {...a} {...register("bio")} />}
      </FormField>
      <div className="sm:col-span-2">
        <ConsentField
          id="men-consent"
          error={errors.consent?.message}
          registration={register("consent")}
        />
      </div>
    </FormShell>
  );
}

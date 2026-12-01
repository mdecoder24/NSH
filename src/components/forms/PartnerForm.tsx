"use client";

import { submitPartner } from "@/app/actions/submit-partner";
import { ConsentField } from "@/components/forms/ConsentField";
import { FormField } from "@/components/forms/FormField";
import { FormShell } from "@/components/forms/FormShell";
import { FormSuccess } from "@/components/forms/FormSuccess";
import { useLeadForm } from "@/components/forms/useLeadForm";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { partnerTypes, requestTypes } from "@/config/forms";
import { partnerSchema } from "@/lib/schemas/partner";

type Values = {
  org_name: string;
  contact_name: string;
  email: string;
  phone: string;
  partner_type: string;
  request_type: string;
  city: string;
  message: string;
  consent: boolean;
};

const defaults: Values = {
  org_name: "",
  contact_name: "",
  email: "",
  phone: "",
  partner_type: "",
  request_type: "",
  city: "",
  message: "",
  consent: false,
};

export function PartnerForm() {
  const { form, ...shell } = useLeadForm<Values>(
    partnerSchema,
    submitPartner,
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
      label="Partnership request"
      submitLabel="Submit Your Enquiry"
      errorCount={Object.keys(errors).length}
    >
      <FormField
        id="par-org"
        label="Organisation / Institution"
        error={errors.org_name?.message}
      >
        {(a) => (
          <Input {...a} autoComplete="organization" {...register("org_name")} />
        )}
      </FormField>
      <FormField
        id="par-name"
        label="Full Name"
        error={errors.contact_name?.message}
      >
        {(a) => (
          <Input {...a} autoComplete="name" {...register("contact_name")} />
        )}
      </FormField>
      <FormField
        id="par-email"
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
        id="par-phone"
        label="Phone Number"
        error={errors.phone?.message}
      >
        {(a) => (
          <Input {...a} type="tel" autoComplete="tel" {...register("phone")} />
        )}
      </FormField>
      <FormField
        id="par-type"
        label="Type of organisation"
        error={errors.partner_type?.message}
      >
        {(a) => (
          <Select {...a} {...register("partner_type")}>
            <option value="">Choose one</option>
            {partnerTypes.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        )}
      </FormField>
      <FormField
        id="par-request"
        label="I am interested in:"
        error={errors.request_type?.message}
      >
        {(a) => (
          <Select {...a} {...register("request_type")}>
            <option value="">Choose one</option>
            {requestTypes.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        )}
      </FormField>
      <FormField
        id="par-city"
        label="City"
        className="sm:col-span-2"
        error={errors.city?.message}
      >
        {(a) => (
          <Input {...a} autoComplete="address-level2" {...register("city")} />
        )}
      </FormField>
      <FormField
        id="par-message"
        label="Tell us how we can work together."
        className="sm:col-span-2"
        error={errors.message?.message}
      >
        {(a) => <Textarea {...a} {...register("message")} />}
      </FormField>
      <div className="sm:col-span-2">
        <ConsentField
          id="par-consent"
          error={errors.consent?.message}
          registration={register("consent")}
        />
      </div>
    </FormShell>
  );
}

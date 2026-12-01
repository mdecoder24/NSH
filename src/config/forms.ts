export const mentoringModes = [
  { value: "online", label: "Online" },
  { value: "offline", label: "Offline" },
  { value: "both", label: "Both" },
] as const;

export const partnerTypes = [
  { value: "school", label: "School" },
  { value: "college", label: "College" },
  { value: "corporate", label: "Corporate" },
  { value: "ngo", label: "NGO" },
  { value: "investor", label: "Investor" },
  { value: "government", label: "Government" },
  { value: "other", label: "Other" },
] as const;

export const requestTypes = [
  { value: "school_program", label: "School skill development program" },
  { value: "masterclass", label: "Masterclass" },
  { value: "industry_partner", label: "Industry partnership" },
  { value: "investment", label: "Investment" },
  { value: "other", label: "Other" },
] as const;

export const valuesOf = <T extends string>(options: readonly { value: T }[]) =>
  options.map((o) => o.value) as [T, ...T[]];

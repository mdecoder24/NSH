export const membershipTypes = [
  { value: "student", label: "Student Membership" },
  { value: "professional", label: "Professional Membership" },
  { value: "mentor", label: "Mentor Membership" },
  { value: "founder", label: "Entrepreneur & Founder Membership" },
  { value: "institutional", label: "Institutional Membership" },
] as const;

export const membershipValues = membershipTypes.map((m) => m.value) as [
  string,
  ...string[],
];

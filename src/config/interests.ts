export const interests = [
  { value: "school", label: "School Skill Development" },
  { value: "mentorship", label: "Mentorship & Career Development" },
  { value: "skillup_circle", label: "SkillUp Circle Membership" },
  { value: "skill_economy", label: "Skill Economy" },
  { value: "institutional", label: "Institutional Partnership" },
  { value: "corporate", label: "Corporate / Industry Collaboration" },
  { value: "mentor", label: "Becoming a Mentor" },
  { value: "investment", label: "Investment / Strategic Partnership" },
  { value: "other", label: "Other" },
] as const;

export const interestValues = interests.map((i) => i.value) as [
  string,
  ...string[],
];

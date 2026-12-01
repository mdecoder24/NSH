import { describe, expect, it } from "vitest";
import { ctaRoutes } from "@/config/site";
import { about } from "@/content/about";
import { contact } from "@/content/contact";
import { mentorship } from "@/content/mentorship";
import { school } from "@/content/school";
import { skillEconomy } from "@/content/skill-economy";
import { skillupCircle } from "@/content/skillup-circle";
import { membershipTypes } from "@/config/membership";

const pages = {
  about,
  contact,
  mentorship,
  school,
  skillEconomy,
  skillupCircle,
};

describe("content", () => {
  it("routes every blueprint button", () => {
    const labels = Object.values(pages).flatMap((page) =>
      Object.values(page).flatMap((s) => s.buttons as string[]),
    );
    expect(labels.length).toBeGreaterThan(10);
    for (const label of labels)
      if (label !== "Submit Your Enquiry")
        expect(ctaRoutes[label], label).toBeTruthy();
  });
  it("spells the brand correctly", () => {
    expect(JSON.stringify(pages)).not.toMatch(
      /Nova Skill Hub|Skillup|Skill-Up/,
    );
  });
  it("keeps membership tiers aligned with the form and free of prices", () => {
    expect(skillupCircle.membership.cards.map((c) => c.title)).toEqual(
      membershipTypes.map((m) => m.label),
    );
    expect(JSON.stringify(skillupCircle.membership)).not.toMatch(
      /₹|Rs\.?\s?\d|INR/,
    );
  });
});

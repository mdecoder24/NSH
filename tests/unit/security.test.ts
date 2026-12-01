import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/schemas/enquiry";
import { mentorSchema } from "@/lib/schemas/mentor";
import { normalisePhone } from "@/lib/schemas/common";
import {
  HONEYPOT_FIELD,
  isHoneypotFilled,
  STARTED_AT_FIELD,
} from "@/lib/security/honeypot";
import { hashIp } from "@/lib/security/ipHash";
import { isFilledTooFast } from "@/lib/security/minFillTime";
import { parseForm } from "@/lib/security/parseForm";

const form = (entries: [string, string][]) => {
  const data = new FormData();
  entries.forEach(([k, v]) => data.append(k, v));
  return data;
};

describe("security helpers", () => {
  it("detects the honeypot", () => {
    expect(isHoneypotFilled(form([[HONEYPOT_FIELD, "x"]]))).toBe(true);
    expect(isHoneypotFilled(form([[HONEYPOT_FIELD, ""]]))).toBe(false);
  });
  it("rejects fast, missing and malformed start times", () => {
    expect(isFilledTooFast(form([[STARTED_AT_FIELD, "1000"]]), 2000)).toBe(
      true,
    );
    expect(isFilledTooFast(form([[STARTED_AT_FIELD, "1000"]]), 4000)).toBe(
      false,
    );
    expect(isFilledTooFast(form([]))).toBe(true);
    expect(isFilledTooFast(form([[STARTED_AT_FIELD, "abc"]]))).toBe(true);
  });
  it("hashes the IP with a salt and requires one", () => {
    expect(hashIp("1.2.3.4", "a")).toMatch(/^[0-9a-f]{64}$/);
    expect(hashIp("1.2.3.4", "a")).not.toBe(hashIp("1.2.3.4", "b"));
    expect(() => hashIp("1.2.3.4", "")).toThrow();
  });
  it("parses arrays and consent", () => {
    expect(
      parseForm(
        form([
          ["interests", "school"],
          ["interests", "other"],
          ["consent", "on"],
        ]),
        ["interests"],
      ),
    ).toEqual({ interests: ["school", "other"], consent: true });
    expect(parseForm(form([]), ["interests"])).toEqual({
      interests: [],
      consent: false,
    });
  });
});

describe("schemas", () => {
  const valid = {
    full_name: "Asha Rao",
    email: "a@example.com",
    phone: "+91 98480 12345",
    role: "Teacher",
    interests: ["school"],
    message: "Hello, we would like to talk.",
    consent: true,
  };
  it("normalises Indian phone numbers", () => {
    expect(normalisePhone("+91 98480 12345")).toBe("+919848012345");
    expect(normalisePhone("098480-12345")).toBe("+919848012345");
  });
  it("accepts a valid enquiry", () =>
    expect(enquirySchema.safeParse(valid).success).toBe(true));
  it("requires consent, interests and a real email", () => {
    expect(enquirySchema.safeParse({ ...valid, consent: false }).success).toBe(
      false,
    );
    expect(enquirySchema.safeParse({ ...valid, interests: [] }).success).toBe(
      false,
    );
    expect(enquirySchema.safeParse({ ...valid, email: "x" }).success).toBe(
      false,
    );
  });
  it("rejects unsafe LinkedIn links and blank experience", () => {
    const mentor = {
      full_name: "Asha Rao",
      email: "a@example.com",
      phone: "9848012345",
      linkedin_url: "javascript:alert(1)",
      current_role: "Engineer",
      expertise: "AI",
      experience_years: "",
      mentoring_mode: "online",
      city: "Hyderabad",
      bio: "Ten years in industry.",
      consent: true,
    };
    const result = mentorSchema.safeParse(mentor);
    expect(result.success).toBe(false);
    if (!result.success)
      expect(Object.keys(result.error.flatten().fieldErrors)).toEqual(
        expect.arrayContaining(["linkedin_url", "experience_years"]),
      );
  });
});

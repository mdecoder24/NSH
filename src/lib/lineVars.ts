import type { CSSProperties } from "react";
import type { RouteLine } from "@/config/site";

/** Fill and text colour of a pillar as CSS variables. */
export function lineVars(line: RouteLine) {
  return {
    "--fill": `var(--color-fill-${line})`,
    "--onfill":
      line === "mentorship"
        ? "var(--color-onfill-dark)"
        : "var(--color-onfill)",
  } as CSSProperties;
}

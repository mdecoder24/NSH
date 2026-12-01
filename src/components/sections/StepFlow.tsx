import type { CardContent } from "@/content/types";
import type { CSSProperties } from "react";
import { linePanel } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type StepFlowProps = { steps: CardContent[]; line: RouteLine };

const columns: Record<number, string> = {
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

/** Steps as rising bars: each one stands higher than the last. */
export function StepFlow({ steps, line }: StepFlowProps) {
  return (
    <ol className={cn("grid gap-x-3 gap-y-8", columns[steps.length])}>
      {steps.map((step, i) => (
        <li
          key={step.title}
          className="grid grid-cols-[4.5rem_1fr] gap-x-5 lg:block"
        >
          <div className="flex items-end lg:h-72">
            <span
              aria-hidden
              style={
                {
                  "--h": `${6 + (i * 12) / (steps.length - 1)}rem`,
                } as CSSProperties
              }
              className={cn(
                "bar flex h-24 w-full items-end p-3 font-display text-h2 font-extrabold lg:h-(--h) lg:p-5 lg:text-h1",
                linePanel[line],
              )}
            >
              {i + 1}
            </span>
          </div>
          <div className="lg:mt-5 lg:pr-3">
            <h3 className="text-h4">{step.title}</h3>
            {step.text.map((t) => (
              <p key={t} className="mt-2 lg:text-small">
                {t}
              </p>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}

import type { CardContent } from "@/content/types";
import { PencilRoute } from "@/components/hand/PencilRoute";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";
import { lineVars } from "@/lib/lineVars";

export type StepFlowProps = { steps: CardContent[]; line: RouteLine };

/** Steps down a winding pencil line. */
export function StepFlow({ steps, line }: StepFlowProps) {
  return (
    <PencilRoute line={line} className="mx-auto max-w-5xl">
      <ol className="space-y-12 md:space-y-10" style={lineVars(line)}>
        {steps.map((step, i) => (
          <li
            key={step.title}
            className={cn(
              "flex items-center gap-5 md:w-[46%] md:gap-7",
              i % 2 ? "md:ml-[54%]" : "md:flex-row-reverse md:text-right",
            )}
          >
            <span
              aria-hidden
              data-anchor
              className="step-number relative flex size-14 shrink-0 items-center justify-center pt-1 font-hand text-h2 md:size-18"
            >
              {i + 1}
            </span>
            <div>
              <h3 className="text-h3">{step.title}</h3>
              {step.text.map((t) => (
                <p key={t} className="mt-1">
                  {t}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </PencilRoute>
  );
}

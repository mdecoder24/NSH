import type { CardContent } from "@/content/types";
import { linePanel } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type StepFlowProps = { steps: CardContent[]; line: RouteLine };

/** Numbered steps joined by one line. */
export function StepFlow({ steps, line }: StepFlowProps) {
  return (
    <ol>
      {steps.map((step, i) => (
        <li
          key={step.title}
          className="relative flex gap-5 pb-7 last:pb-0 md:gap-7"
        >
          {i < steps.length - 1 ? (
            <span
              aria-hidden
              className="absolute top-12 bottom-0 left-[1.4375rem] w-0.5 bg-line"
            />
          ) : null}
          <span
            aria-hidden
            className={cn(
              "flex size-12 shrink-0 items-center justify-center rounded-full font-display text-h3 font-bold",
              linePanel[line],
            )}
          >
            {i + 1}
          </span>
          <div className="pt-2.5">
            <h3 className="text-h3">{step.title}</h3>
            {step.text.map((t) => (
              <p key={t} className="mt-1.5">
                {t}
              </p>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}

import type { CardContent } from "@/content/types";
import { Station } from "@/components/ui/Station";
import type { RouteLine } from "@/config/site";
import { lineBg } from "@/config/lines";
import { cn } from "@/lib/cn";

export type StepFlowProps = { steps: CardContent[]; line: RouteLine };

const cols: Record<number, string> = {
  5: "lg:grid-cols-3",
  6: "lg:grid-cols-3",
};

/** A process drawn as stops on one route: vertical on small screens, horizontal on large. */
export function StepFlow({ steps, line }: StepFlowProps) {
  return (
    <ol
      className={cn("grid lg:gap-y-14", cols[steps.length] ?? "lg:grid-cols-4")}
    >
      {steps.map((step, i) => {
        const last = i === steps.length - 1;
        return (
          <li
            key={step.title}
            className="rise relative pb-10 pl-11 last:pb-0 lg:pt-14 lg:pr-8 lg:pb-0 lg:pl-0"
          >
            <span
              aria-hidden
              className={cn(
                "draw-x absolute top-3 left-3 h-full w-1 lg:top-3 lg:left-0 lg:h-1 lg:w-full",
                lineBg[line],
                last && "hidden",
              )}
            />
            <Station
              line={line}
              filled={last}
              className="absolute top-0.5 left-0 size-7 border-[6px] shadow-card lg:top-0"
            />
            <h3 className="text-h3">{step.title}</h3>
            {step.text.map((t) => (
              <p key={t} className="mt-2">
                {t}
              </p>
            ))}
          </li>
        );
      })}
    </ol>
  );
}

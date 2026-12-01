import { ArrowRight } from "lucide-react";
import { Fragment } from "react";

// Blueprint guideline: show the connection between students, mentors and industry professionals.
const people = ["Students", "Mentors", "Industry professionals"];

export function CareerPathway() {
  return (
    <figure aria-label="Students connect to mentors, and mentors connect to industry professionals">
      <p className="flex flex-wrap items-center gap-x-6 gap-y-2 font-display text-h2 font-extrabold text-ink">
        {people.map((name, i) => (
          <Fragment key={name}>
            {i > 0 ? (
              <ArrowRight
                size={56}
                strokeWidth={2}
                aria-hidden
                className="size-8 text-accent md:size-11"
              />
            ) : null}
            <span>{name}</span>
          </Fragment>
        ))}
      </p>
    </figure>
  );
}

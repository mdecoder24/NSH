import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { about } from "@/content/about";
import { skillupCircle } from "@/content/skillup-circle";
import { Scrub } from "@/components/hand/Scrub";
import { Container } from "@/components/layout/Container";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { bharatHeading } from "@/config/site";

const people = (skillupCircle.idea.intro[0] ?? "")
  .split("→")
  .map((p) => p.trim());

const words = (about.vision.intro[1] ?? "").split(" ");

const turn = (i: number, n: number) =>
  ({ "--i": i, "--n": n }) as CSSProperties;

/** Bharat 2047 (D-023) written in chalk: heading requested by the owner, every other word from the blueprint. */
export function BharatSection() {
  return (
    <section id="bharat-2047">
      <Scrub className="pin pin-board">
        <div className="pin-inner py-6">
          <Container className="h-full">
            <div className="board panel relative flex h-full flex-col justify-center gap-7 px-5 py-12 sm:px-10 lg:px-16">
              <h2 className="relative w-fit font-hand text-display">
                <span className="write-in block" style={turn(0, 2.6)}>
                  <span className="chalk block">{bharatHeading}</span>
                </span>
                <span
                  aria-hidden
                  className="chalk-stick"
                  style={turn(0, 2.6)}
                />
              </h2>
              <p
                className="max-w-4xl font-hand text-h3 leading-relaxed"
                style={{ "--n": words.length * 2.6 } as CSSProperties}
              >
                {words.map((word, i) => (
                  <span
                    key={i}
                    className="word-in"
                    style={{ "--i": i + words.length } as CSSProperties}
                  >
                    {word}{" "}
                  </span>
                ))}
              </p>
              <ul className="flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-3 font-hand text-h3 text-chalk-yellow">
                {people.map((person, i) => (
                  <li
                    key={person}
                    className="write-in flex items-center gap-4"
                    style={turn(i + 28, 36)}
                  >
                    {person}
                    {i < people.length - 1 ? (
                      <ArrowRight
                        size={26}
                        strokeWidth={2.5}
                        aria-hidden
                        className="text-chalk"
                      />
                    ) : null}
                  </li>
                ))}
              </ul>
              <CtaButtons
                labels={["Join SkillUp Circle", "Become a Mentor"]}
                panel
              />
              <span
                aria-hidden
                className="absolute -bottom-3 left-[12%] h-2.5 w-12 rounded-sm bg-chalk"
              />
              <span
                aria-hidden
                className="absolute -bottom-3 left-[34%] h-2.5 w-8 rounded-sm bg-chalk-yellow md:left-[20%]"
              />
              <span
                aria-hidden
                className="absolute right-[10%] -bottom-4 h-5 w-24 rounded-sm bg-fill-economy"
              />
            </div>
          </Container>
        </div>
      </Scrub>
    </section>
  );
}

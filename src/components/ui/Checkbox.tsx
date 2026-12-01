import type { ComponentPropsWithRef, ReactNode } from "react";

export type CheckboxProps = ComponentPropsWithRef<"input"> & {
  label: ReactNode;
};

export function Checkbox({ label, id, ...props }: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="flex min-h-11 cursor-pointer items-start gap-3 rounded-control py-2 text-copy hover:text-ink"
    >
      <input
        id={id}
        type="checkbox"
        className="mt-0.5 size-5 shrink-0 accent-primary focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary focus-visible:outline-none"
        {...props}
      />
      <span>{label}</span>
    </label>
  );
}

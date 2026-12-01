import { useId } from "react";
import { HONEYPOT_FIELD } from "@/lib/security/honeypot";

/** Off-screen trap field. People and assistive tech never reach it; bots fill it. */
export function Honeypot() {
  const id = useId();
  return (
    <div
      aria-hidden
      className="absolute -left-[9999px] h-px w-px overflow-hidden"
    >
      <label htmlFor={id}>Leave this empty</label>
      <input
        id={id}
        name={HONEYPOT_FIELD}
        type="text"
        tabIndex={-1}
        autoComplete="off"
      />
    </div>
  );
}

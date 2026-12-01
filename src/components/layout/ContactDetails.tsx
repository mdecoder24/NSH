import { contactDetails, isPlaceholder } from "@/config/site";
import { cn } from "@/lib/cn";

export type ContactDetailsProps = { onFill?: boolean; className?: string };

export function ContactDetails({ onFill, className }: ContactDetailsProps) {
  return (
    <dl className={cn("space-y-3", className)}>
      {contactDetails.map(({ label, value, placeholder }) => (
        <div key={label} className="grid grid-cols-[5.5rem_1fr] gap-3">
          <dt className={onFill ? "text-onfill/80" : "text-muted"}>{label}</dt>
          <dd className={cn("font-medium break-words", !onFill && "text-ink")}>
            {isPlaceholder(value) ? placeholder : value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

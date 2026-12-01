import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";

export const metadata = { robots: { index: false } };

const swatches = [
  "bg-canvas",
  "bg-mist",
  "bg-line",
  "bg-edge",
  "bg-ink",
  "bg-copy",
  "bg-muted",
  "bg-primary",
  "bg-primary-deep",
  "bg-accent",
  "bg-growth",
  "bg-danger",
];
const scale = [
  "text-display",
  "text-h1",
  "text-h2",
  "text-h3",
  "text-h4",
  "text-lead",
  "text-body",
  "text-small",
];

export default function DevUiPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <Container className="space-y-10 py-16">
      <h1 className="text-h1">UI primitives</h1>
      <div className="flex flex-wrap gap-3">
        {swatches.map((s) => (
          <div
            key={s}
            className={`${s} size-20 border border-line`}
            title={s}
          />
        ))}
      </div>
      <div>
        {scale.map((s) => (
          <p key={s} className={s}>
            {s}
          </p>
        ))}
      </div>
      <div className="flex gap-3">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="quiet">Quiet</Button>
        <Button disabled>Disabled</Button>
      </div>
      <Card>Card</Card>
      <Badge>Badge</Badge>
      <Input aria-label="Input" placeholder="Input" />
      <Input aria-label="Invalid" aria-invalid defaultValue="Invalid" />
      <Input aria-label="Disabled" disabled defaultValue="Disabled" />
      <Select aria-label="Select">
        <option>Select</option>
      </Select>
      <Textarea aria-label="Textarea" />
      <Checkbox id="dev-check" label="Checkbox" />
    </Container>
  );
}

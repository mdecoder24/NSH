import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <Container className="py-24 md:py-36">
      <h1 className="text-h1">Page not found</h1>
      <p className="mt-4 text-lead">
        The page may have moved, or the link may be incorrect.
      </p>
      <ButtonLink href="/" className="mt-8">
        Go to the home page
      </ButtonLink>
    </Container>
  );
}

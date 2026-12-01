import { about } from "@/content/about";
import { contact } from "@/content/contact";
import { ActivityCarousel } from "@/components/gallery/ActivityCarousel";
import { FeaturedImage } from "@/components/gallery/FeaturedImage";
import { ImageGrid } from "@/components/gallery/ImageGrid";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { CTABand } from "@/components/sections/CTABand";
import { getGallery } from "@/lib/gallery";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: "Activities & Impact",
  description: about.intro.intro[4] ?? "",
  path: "/activities",
});

export default async function ActivitiesPage() {
  const items = await getGallery();
  const featured = items.find((i) => i.featured) ?? items[0];
  const rest = items.filter((i) => i !== featured);
  return (
    <>
      <Container className="pt-12 md:pt-20">
        <h1 className="text-hero">Our Activities &amp; Impact</h1>
        <p className="mt-6 mb-12 max-w-3xl text-lead text-ink">
          {about.intro.intro[4]}
        </p>
        {featured ? <FeaturedImage item={featured} priority /> : null}
      </Container>
      <Section>
        <ImageGrid items={rest} />
      </Section>
      {items.length > 8 ? (
        <Section ruled>
          <ActivityCarousel items={items} label="Our Activities & Impact" />
        </Section>
      ) : null}
      <CTABand
        content={contact.closing}
        line="mentorship"
        buttons={["Organise a Masterclass", "Contact Our Team"]}
      />
    </>
  );
}

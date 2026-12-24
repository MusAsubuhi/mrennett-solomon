import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DistributorForm } from "@/components/DistributorForm";
import { PageHeader, SectionHeading } from "@/components/Section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Become a distributor",
  description: "Stock Solo's in your shop, supermarket or business in Kenya and East Africa.",
  path: "/distributors",
});

export default function DistributorsPage() {
  return (
    <>
      <PageHeader>
        <Breadcrumbs items={[{ name: "Distributors", path: "/distributors" }]} />
        <div className="mt-6">
          <SectionHeading as="h1" eyebrow="Wholesale" title="Become a distributor" intro="We welcome retailers, wholesalers, supermarkets and distributors across Kenya and East Africa." />
        </div>
      </PageHeader>
      <div className="mx-auto grid max-w-page gap-12 px-4 py-12 sm:px-6 md:grid-cols-2">
        <div className="space-y-4 text-lg">
          <p>Shower gel is available in 500 mL, 750 mL, 1 L and 5 L, so you can stock for the shelf or for bulk use.</p>
          <p>Fill in the form and WhatsApp opens with your details ready to send.</p>
        </div>
        <DistributorForm />
      </div>
    </>
  );
}

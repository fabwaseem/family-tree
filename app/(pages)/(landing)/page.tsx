import { LandingPage } from "@/components/landing/landing-page";
import { JsonLd } from "@/components/seo/json-ld";
import {
  getFaqPageJsonLd,
  getOrganizationJsonLd,
  getWebApplicationJsonLd,
  getWebsiteJsonLd,
} from "@/lib/seo/json-ld";
import { homeMetadata } from "@/lib/seo/pages";

export const metadata = homeMetadata;

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          getOrganizationJsonLd(),
          getWebsiteJsonLd(),
          getWebApplicationJsonLd(),
          getFaqPageJsonLd(),
        ]}
      />
      <LandingPage />
    </>
  );
}

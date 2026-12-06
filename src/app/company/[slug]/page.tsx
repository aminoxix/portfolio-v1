import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { workExperience } from "~/app/_components/lib/data";
import type { WorkExperience } from "~/app/_components/lib/type";
import { SITE_URL } from "~/app/_components/lib/seo";
import CompanyProfile from "~/app/_components/molecules/company";
import JsonLd from "~/app/_components/atoms/json-ld";

export function generateStaticParams() {
  return workExperience.map((company) => ({
    slug: String(company.track),
  }));
}

function getCompany(slug: string) {
  return workExperience.find((company) => String(company.track) === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompany(slug);

  if (!company) return {};

  const title = `${company.role} at ${company.officialName}`;
  const description = `${company.role} at ${company.officialName} (${company.description}). ${company.responsibilities[0] ?? ""}`.slice(
    0,
    200,
  );

  return {
    title,
    description,
    alternates: {
      canonical: `/company/${company.track}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/company/${company.track}`,
      type: "article",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

function buildBreadcrumbJsonLd(company: WorkExperience) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: company.officialName,
        item: `${SITE_URL}/company/${company.track}`,
      },
    ],
  };
}

const CompanySlug = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const company = getCompany(slug);

  if (!company) notFound();

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(company)} />
      <CompanyProfile company={company} />
    </>
  );
};

export default CompanySlug;

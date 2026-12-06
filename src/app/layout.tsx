import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";

import "~/styles/globals.css";

import { TRPCReactProvider } from "~/trpc/react";

import Footer from "./_components/organisms/footer";
import Navbar from "./_components/organisms/navbar";
import JsonLd from "./_components/atoms/json-ld";
import { PERSON, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./_components/lib/seo";

import Providers from "./QueryProvider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s — ${PERSON.displayName}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: PERSON.legalName, url: SITE_URL }],
  creator: PERSON.legalName,
  keywords: [
    "Anshumaan Kumar Prasad",
    "aminoxix",
    "frontend engineer",
    "react developer",
    "next.js developer portfolio",
    "typescript",
    "web3 frontend",
    "frontend security",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/images/aminoxix.png",
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    creator: "@aminoxix",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  other: {
    "msvalidate.01": "5E2617311F8A9953A1B181DC06CF60E6",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: PERSON.legalName,
  alternateName: PERSON.handle,
  jobTitle: PERSON.jobTitle,
  worksFor: PERSON.worksFor
    ? { "@type": "Organization", name: PERSON.worksFor }
    : undefined,
  description: PERSON.bio,
  image: PERSON.image,
  url: SITE_URL,
  sameAs: PERSON.sameAs,
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  publisher: { "@id": `${SITE_URL}/#person` },
  inLanguage: "en-US",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="bg-black">
        <JsonLd data={personJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <div className="mx-auto max-w-7xl">
          <div className="flex min-h-screen grow flex-col items-center justify-between gap-14 overflow-hidden px-6 py-4 font-poppins md:gap-20">
            <Navbar />
            <div className="w-full md:w-[700px] lg:w-[800px]">
              <TRPCReactProvider>{children}</TRPCReactProvider>
            </div>
            <Providers>
              <Footer />
            </Providers>
          </div>
        </div>
      </body>
    </html>
  );
}

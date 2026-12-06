import type { Metadata } from "next";
import { PERSON } from "~/app/_components/lib/seo";
import CreateTestimony from "./create-testimony";

export const metadata: Metadata = {
  title: "Submit a testimonial",
  description: `Share a testimonial about working with ${PERSON.legalName} (${PERSON.handle}).`,
  alternates: {
    canonical: "/testimony/new",
  },
  robots: {
    index: false,
    follow: true,
  },
};

const NewTestimonyPage = () => <CreateTestimony />;

export default NewTestimonyPage;

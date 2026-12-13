import { LegalDocumentView } from "@/components/legal/legal-document";
import {
  getLegalDocument,
  type LegalDocumentSlug,
} from "@/lib/legal-documents";
import { PublicLayout } from "@/layouts/public-layout";

interface LegalPageProps {
  slug: LegalDocumentSlug;
}

export const LegalPage = async ({ slug }: LegalPageProps) => {
  const document = await getLegalDocument(slug);

  return (
    <PublicLayout pageKey="about" tone="light">
      <LegalDocumentView document={document} slug={slug} />
    </PublicLayout>
  );
};

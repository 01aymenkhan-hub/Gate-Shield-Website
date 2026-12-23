import { PageShell } from '@/components/common/PageShell';
import { ProductModulePageClient } from '@/components/products/ProductModulePageClient';
import {
  buildProductMetadata,
  buildProductSchemas,
} from '@/components/products/ProductPageSchema';
import { mailManagementData } from '@/data/products/mailManagementData';

export const metadata = buildProductMetadata(mailManagementData);

const { softwareSchema, howToSchema, faqSchema } =
  buildProductSchemas(mailManagementData);

export default function MailManagementSystemPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ProductModulePageClient config={mailManagementData} />
    </PageShell>
  );
}

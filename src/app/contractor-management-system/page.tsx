import { PageShell } from '@/components/common/PageShell';
import { ProductModulePageClient } from '@/components/products/ProductModulePageClient';
import {
  buildProductMetadata,
  buildProductSchemas,
} from '@/components/products/ProductPageSchema';
import { contractorManagementData } from '@/data/products/contractorManagementData';

export const metadata = buildProductMetadata(contractorManagementData);

const { softwareSchema, howToSchema, faqSchema } = buildProductSchemas(
  contractorManagementData
);

export default function ContractorManagementSystemPage() {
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
      <ProductModulePageClient config={contractorManagementData} />
    </PageShell>
  );
}

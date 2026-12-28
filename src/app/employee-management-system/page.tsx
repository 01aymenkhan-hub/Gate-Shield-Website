import { PageShell } from '@/components/common/PageShell';
import { ProductModulePageClient } from '@/components/products/ProductModulePageClient';
import {
  buildProductMetadata,
  buildProductSchemas,
} from '@/components/products/ProductPageSchema';
import { employeeManagementData } from '@/data/products/employeeManagementData';

export const metadata = buildProductMetadata(employeeManagementData);

const { softwareSchema, howToSchema, faqSchema } = buildProductSchemas(
  employeeManagementData
);

export default function EmployeeManagementSystemPage() {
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
      <ProductModulePageClient config={employeeManagementData} />
    </PageShell>
  );
}

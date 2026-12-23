import { PageShell } from '@/components/common/PageShell';
import { ProductModulePageClient } from '@/components/products/ProductModulePageClient';
import {
  buildProductMetadata,
  buildProductSchemas,
} from '@/components/products/ProductPageSchema';
import { warehouseGateData } from '@/data/products/warehouseGateData';

export const metadata = buildProductMetadata(warehouseGateData);

const { softwareSchema, howToSchema, faqSchema } =
  buildProductSchemas(warehouseGateData);

export default function WarehouseGateManagementPage() {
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
      <ProductModulePageClient config={warehouseGateData} />
    </PageShell>
  );
}

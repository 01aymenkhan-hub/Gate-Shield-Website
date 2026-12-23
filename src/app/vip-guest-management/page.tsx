import { PageShell } from '@/components/common/PageShell';
import { ProductModulePageClient } from '@/components/products/ProductModulePageClient';
import {
  buildProductMetadata,
  buildProductSchemas,
} from '@/components/products/ProductPageSchema';
import { vipGuestData } from '@/data/products/vipGuestData';

export const metadata = buildProductMetadata(vipGuestData);

const { softwareSchema, howToSchema, faqSchema } =
  buildProductSchemas(vipGuestData);

export default function VipGuestManagementPage() {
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
      <ProductModulePageClient config={vipGuestData} />
    </PageShell>
  );
}

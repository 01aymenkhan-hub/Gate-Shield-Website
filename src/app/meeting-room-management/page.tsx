import { PageShell } from '@/components/common/PageShell';
import { ProductModulePageClient } from '@/components/products/ProductModulePageClient';
import {
  buildProductMetadata,
  buildProductSchemas,
} from '@/components/products/ProductPageSchema';
import { meetingRoomData } from '@/data/products/meetingRoomData';

export const metadata = buildProductMetadata(meetingRoomData);

const { softwareSchema, howToSchema, faqSchema } =
  buildProductSchemas(meetingRoomData);

export default function MeetingRoomManagementPage() {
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
      <ProductModulePageClient config={meetingRoomData} />
    </PageShell>
  );
}

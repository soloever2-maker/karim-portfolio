import { ServicePage, serviceMetadata } from '@/components/ServicePage';
import { retreatService } from '@/data/services';

export const metadata = serviceMetadata(retreatService);

export default function RetreatWebsiteDesign() {
  return <ServicePage service={retreatService} />;
}

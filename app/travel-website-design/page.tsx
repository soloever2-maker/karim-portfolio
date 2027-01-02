import { ServicePage, serviceMetadata } from '@/components/ServicePage';
import { travelService } from '@/data/services';

export const metadata = serviceMetadata(travelService);

export default function TravelWebsiteDesign() {
  return <ServicePage service={travelService} />;
}

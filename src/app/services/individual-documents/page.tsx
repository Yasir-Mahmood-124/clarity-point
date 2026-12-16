import { ServicePage, serviceMetadata } from "@/components/services/ServicePage/ServicePage";
import { getService } from "@/content/services";

const service = getService("individual");

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServicePage service={service} />;
}

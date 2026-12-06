import { buildProjectMetadata, renderProjectPage } from "@/lib/projectPage";

export const metadata = buildProjectMetadata("foundersignal");

export default function FounderSignalPage() {
  return renderProjectPage("foundersignal");
}

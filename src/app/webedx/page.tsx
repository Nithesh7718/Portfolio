import { buildProjectMetadata, renderProjectPage } from "@/lib/projectPage";

export const metadata = buildProjectMetadata("webedx");

export default function WebEdxPage() {
  return renderProjectPage("webedx");
}

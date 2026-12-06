import { buildProjectMetadata, renderProjectPage } from "@/lib/projectPage";

export const metadata = buildProjectMetadata("ner-shield");

export default function NerShieldPage() {
  return renderProjectPage("ner-shield");
}

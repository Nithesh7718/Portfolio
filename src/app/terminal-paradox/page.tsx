import { buildProjectMetadata, renderProjectPage } from "@/lib/projectPage";

export const metadata = buildProjectMetadata("terminal-paradox");

export default function TerminalParadoxPage() {
  return renderProjectPage("terminal-paradox");
}

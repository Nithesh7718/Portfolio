import { notFound, permanentRedirect } from "next/navigation";
import { LEGACY_SLUG_REDIRECTS } from "@/data/portfolio";

type Params = { slug: string };

export default async function LegacyWorkRedirectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const target = LEGACY_SLUG_REDIRECTS[slug];
  if (!target) notFound();
  permanentRedirect(target);
}

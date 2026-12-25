"use client";

import { RecapLauncher, useRecapSeason } from "@bengo-hub/shared-ui-lib/recap";
import { useMyRecap, useRecapBrand } from "@/hooks/useRecap";
import { orgRoute } from "@/lib/routes";
import { useOrgSlug } from "@/providers/org-slug-provider";

/**
 * The season's Year in Review banner at the top of the jobs screen (1 December to 31 January),
 * with the one-time spotlight. Asked for only in season; a rider with nothing yet sees nothing.
 */
export function YearInReviewBanner() {
  const orgSlug = useOrgSlug();
  const season = useRecapSeason();
  const brand = useRecapBrand();
  const { data } = useMyRecap(undefined, season !== null);
  if (!season || !data) return null;
  return <RecapLauncher recap={data} brand={brand} appKey="rider" href={orgRoute(orgSlug, "/year")} />;
}

"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Recap, RecapBrand } from "@bengo-hub/shared-ui-lib/recap";
import { api } from "@/lib/api";
import { useBrandConfig } from "@/hooks/useBrandConfig";
import { useOrgSlug } from "@/providers/org-slug-provider";

/** The year picker: this year and the two before it. */
export function recentYears(now = new Date()): number[] {
  const y = now.getFullYear();
  return [y, y - 1, y - 2];
}

/**
 * The rider's own Year in Review (logistics-api GET /{tenant}/riders/me/recap): deliveries,
 * distance, on-time share, rating and busiest day. Null when the year is not open or the business
 * turned staff recaps off. Without a year it is the one in season, for the home banner.
 */
export function useMyRecap(year?: number, enabled = true) {
  const orgSlug = useOrgSlug();
  return useQuery<Recap | null>({
    queryKey: ["my-recap", orgSlug, year ?? "season"],
    queryFn: () => api.get<Recap | null>(`/${orgSlug}/riders/me/recap${year ? `?year=${year}` : ""}`),
    enabled: !!orgSlug && enabled,
    staleTime: 10 * 60 * 1000,
    retry: 1,
  });
}

/** The cards in the business's colours and logo, the same branding as the rest of the app. */
export function useRecapBrand(): RecapBrand {
  const { data } = useBrandConfig();
  return useMemo(
    () => ({ name: data?.name ?? "", logoUrl: data?.logoUrl ?? null, theme: { primary: data?.primaryColor || "#f97316" } }),
    [data?.name, data?.logoUrl, data?.primaryColor],
  );
}

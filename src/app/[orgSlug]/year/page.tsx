"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RecapPanel } from "@bengo-hub/shared-ui-lib/recap";
import { BottomNav } from "@/components/layout/bottom-nav";
import { recentYears, useMyRecap, useRecapBrand } from "@/hooks/useRecap";
import { orgRoute } from "@/lib/routes";
import { useOrgSlug } from "@/providers/org-slug-provider";

/** The rider's own Year in Review: deliveries, distance, on-time share, rating and busiest day. */
export default function RiderYearPage() {
  const orgSlug = useOrgSlug();
  const years = useMemo(() => recentYears(), []);
  const [year, setYear] = useState(years[0]);
  const brand = useRecapBrand();
  const q = useMyRecap(year);

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 pb-20">
      <nav aria-label="Back" className="sticky top-0 z-40 border-b bg-white px-4 py-3">
        <Link
          href={orgRoute(orgSlug, "/")}
          className="flex h-9 w-9 items-center justify-center rounded-lg active:bg-gray-100"
          aria-label="Back to jobs"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
      </nav>
      <main className="flex-1 p-4 sm:p-6">
        {/* The panel's hero carries the page title (its own h1). */}
        <RecapPanel
          appKey="rider"
          recap={q.data ?? null}
          brand={brand}
          loading={q.isLoading}
          error={q.isError ? q.error : undefined}
          onRetry={() => void q.refetch()}
          years={years}
          year={year}
          onYearChange={setYear}
        />
      </main>
      <BottomNav />
    </div>
  );
}

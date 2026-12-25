"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRecapNavBadge, useRecapSeason } from "@bengo-hub/shared-ui-lib/recap";
import { useOrgSlug } from "@/providers/org-slug-provider";
import { CalendarRange, Home, Package, DollarSign, Settings } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", icon: Home, path: "" },
  { label: "Deliveries", icon: Package, path: "/deliveries" },
  { label: "Earnings", icon: DollarSign, path: "/earnings" },
  { label: "Settings", icon: Settings, path: "/settings" },
];

// In the Year in Review season (1 December to 31 January) the rider's year joins the bar, with a
// "New" badge until it is opened; outside it the page stays at /year.
const YEAR_ITEM = { label: "Your year", icon: CalendarRange, path: "/year" };

export function BottomNav() {
  const pathname = usePathname();
  const orgSlug = useOrgSlug();
  const season = useRecapSeason();
  const badge = useRecapNavBadge("rider");
  const items = season ? [...NAV_ITEMS.slice(0, 3), YEAR_ITEM, NAV_ITEMS[3]] : NAV_ITEMS;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white pb-safe">
      <div className="mx-auto flex max-w-lg">
        {items.map((item) => {
          const href = `/${orgSlug}${item.path}`;
          const isActive =
            item.path === ""
              ? pathname === `/${orgSlug}` || pathname === `/${orgSlug}/`
              : pathname.startsWith(href);

          return (
            <Link
              key={item.label}
              href={href}
              className={`relative flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[10px] font-medium transition-colors ${
                isActive ? "text-orange-500" : "text-gray-400"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
              {item === YEAR_ITEM && badge ? (
                <span className="absolute right-[18%] top-1 rounded-full bg-orange-500 px-1.5 text-[9px] font-semibold leading-4 text-white">
                  {badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

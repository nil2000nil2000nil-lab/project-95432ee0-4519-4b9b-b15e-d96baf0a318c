import { getRouteApi } from "@tanstack/react-router";
import { useCallback } from "react";

import type { Filters } from "@/lib/shop";

const route = getRouteApi("/");

/** Catalogue filters live in the URL so a filtered view can be shared and survives reloads. */
export function useFilters() {
  const filters: Filters = route.useSearch();
  const navigate = route.useNavigate();

  const setFilters = useCallback(
    (next: Filters, scrollToCatalogue = false) => {
      void navigate({ to: ".", search: next, replace: true, resetScroll: false });
      if (scrollToCatalogue) {
        requestAnimationFrame(() => document.getElementById("pieces")?.scrollIntoView({ behavior: "smooth", block: "start" }));
      }
    },
    [navigate],
  );

  return { filters, setFilters };
}

/** Returns a copy of the filters with one key set, or removed when the value is undefined. */
export function withFilter<K extends keyof Filters>(filters: Filters, key: K, value: Filters[K] | undefined): Filters {
  const next: Filters = { ...filters };
  if (value === undefined) delete next[key];
  else next[key] = value;
  return next;
}

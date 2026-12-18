import type { ReactNode } from "react";
import type { CityConfig } from "@/lib/cities";

export function CityThemeWrapper({ city, children }: { city: CityConfig; children: ReactNode }) {
  return <div className="city-page" data-city-theme={city.theme}>{children}</div>;
}

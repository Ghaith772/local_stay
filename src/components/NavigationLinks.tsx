"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import type { NavItem } from "@/lib/nav";

type NavigationLinksProps = {
  items: NavItem[];
  className: string;
  onNavigate?: () => void;
};

function LinkItems({
  items, className, onNavigate, pathname, category,
}: NavigationLinksProps & { pathname?: string; category?: string | null }) {
  return (
    <ul className={className}>
      {items.map((item) => {
        const [path, query] = item.href.split("?");
        const itemCategory = new URLSearchParams(query).get("category");
        const current = pathname === path && (!itemCategory || itemCategory === category);
        return (
          <li key={item.href}>
            <Link href={item.href} className="nav-link" aria-current={current ? "page" : undefined} onClick={onNavigate}>
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ActiveLinks(props: NavigationLinksProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  return <LinkItems {...props} pathname={pathname} category={searchParams.get("category")} />;
}

/** Keep the static shell renderable while query-aware active links hydrate. */
export function NavigationLinks(props: NavigationLinksProps) {
  return (
    <Suspense fallback={<LinkItems {...props} />}>
      <ActiveLinks {...props} />
    </Suspense>
  );
}

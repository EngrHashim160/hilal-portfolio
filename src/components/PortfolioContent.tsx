"use client";

import { usePathname } from "next/navigation";
import { RouteGuard } from "./RouteGuard";

export function PortfolioContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <main id="main-content" tabIndex={-1} className={pathname === "/" ? undefined : "portfolio-inner"}>
      {pathname === "/" ? children : <RouteGuard key={pathname}>{children}</RouteGuard>}
    </main>
  );
}

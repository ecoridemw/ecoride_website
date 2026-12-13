import type { CSSProperties, ReactNode } from "react";
import { IndexHeader } from "@/components/widgets/index-header";
import { SiteFooter } from "@/components/widgets/site-footer";
import { pageThemes } from "@/config/site-content";
import type { PublicPageKey } from "@/types";
import { cn } from "@/utils/cn";

// the public layout is the standard wrapper for all public-facing pages,
// providing a consistent header, footer, and page styling based on the page key
interface PublicLayoutProps {
  children: ReactNode;
  pageKey: PublicPageKey;
  overlayHeader?: boolean;
  tone?: "brand" | "light";
}

//  the public layout is predefined and standardised
export const PublicLayout = ({
  children,
  pageKey,
  tone = "brand",
  overlayHeader = false,
}: PublicLayoutProps) => {
  const theme = pageThemes[pageKey];
  const pageStyle = {
    "--page-color": theme.pageColor,
    "--page-color-gradient": theme.pageBgColor,
  } as CSSProperties;

  // the main div is the page surface
  return (
    <div
      className={cn(
        "relative z-0 min-h-screen",
        tone === "light" ? "page-surface-light" : "page-surface",
      )}
      style={pageStyle}
    >
      <IndexHeader overlay={overlayHeader} />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
};

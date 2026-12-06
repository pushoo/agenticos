import type { Metadata, Viewport } from "next";
import { getTranslations } from "next-intl/server";

import { SITE } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("pages.meta");
  return {
    title: t("emailChangeTitle"),
    robots: { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
};

export default function EmailChangeConfirmLayout({ children }: { children: React.ReactNode }) {
  return children;
}

import { FooterFeature } from "@/features/footer";
import { HeaderFeature } from "@/features/header";
import type { ReactNode } from "react";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <HeaderFeature />
      <main className="flex-1">{children}</main>
      <FooterFeature />
    </>
  );
}

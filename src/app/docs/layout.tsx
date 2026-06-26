import { DocsLayout } from "fumadocs-ui/layouts/notebook";
import type { ReactNode } from "react";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";

export default function Layout({ children }: { readonly children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.pageTree}
      sidebar={{
        tabs: false,
      }}
      themeSwitch={{
        mode: "light-dark",
      }}
      {...baseOptions}
    >
      {children}
    </DocsLayout>
  );
}

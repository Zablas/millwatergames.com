import type { Metadata } from "next";

export const metadata: Metadata = {
  icons: { icon: "/capygrove/icon-512.png" },
};

export default function CapyGroveLayout({ children }: LayoutProps<"/capygrove">) {
  return children;
}

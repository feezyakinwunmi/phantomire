import type { Metadata } from "next";

/** The admin is private, so search engines should leave it alone. */
export const metadata: Metadata = {
  title: "Admin | Phantomire Technologies",
  robots: "noindex, nofollow",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}

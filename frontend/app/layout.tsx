import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "AidAtlas — College funding intelligence",
  description:
    "Source-aware U.S. college admissions and financial-aid intelligence for international students.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

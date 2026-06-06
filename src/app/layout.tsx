import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Speed Mentoring — UX & Design | AsociaceUX",
  description: "Designový meetup pro juniory. Speed mentoring s předními UX a product designéry. 25. června 2026, kanceláře MEWS, Praha.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

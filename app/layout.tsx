import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aldrin Dado",
  description: "Personal site",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="darkTheme">{children}</body>
    </html>
  );
}

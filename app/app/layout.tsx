import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TODO: project name",
  description: "TODO: one line on what this does",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-neutral-900 antialiased">
        {children}
      </body>
    </html>
  );
}

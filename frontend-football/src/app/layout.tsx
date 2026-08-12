import type { Metadata } from "next";
import "./globals.css";
import GlobalLayout from "@/shared/components/layout/GlobalLayout";

export const metadata: Metadata = {
  title: "FootballHub - Premier League Hub & Jersey Shop",
  description: "Official premium jersey shop, ticketing system, live league standings and match stats.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <GlobalLayout>{children}</GlobalLayout>
      </body>
    </html>
  );
}


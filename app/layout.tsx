import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "robinbank — Global money infrastructure",
  description: "Programmable accounts, instant settlement and stablecoin infrastructure for global companies.",
  openGraph: {
    title: "robinbank",
    description: "Global money infrastructure, built to stay open.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

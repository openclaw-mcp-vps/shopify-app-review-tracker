import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shopify App Review Tracker — Monitor Competitor Reviews & Ratings",
  description:
    "Track competitor Shopify app reviews, rating changes, and feature requests to identify market gaps. Get real-time notifications and stay ahead of the competition."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="3be217c0-ac77-4989-b591-a34abcf07a4c"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}

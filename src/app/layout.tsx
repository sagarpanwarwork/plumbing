import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Plumbing Spl. | Professional Residential & Commercial Plumbers",
  description: "Get 24/7 expert residential and commercial plumbing repairs, upfront flat rate pricing, drain cleaning, water heater installs, and professional leak repairs in New York.",
  keywords: "plumbing services, drain cleaning, commercial plumbing, residential plumbing, water heaters, 24/7 emergency plumbers, plumbing repair",
  authors: [{ name: "Plumbing Spl." }],
  openGraph: {
    title: "Plumbing Spl. | Professional Residential & Commercial Plumbers",
    description: "Get 24/7 expert residential and commercial plumbing repairs with upfront pricing and uniformed professionals.",
    type: "website",
    url: "https://plumbingspl.com",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

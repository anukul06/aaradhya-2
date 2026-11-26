import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aaradhyatravel.com"),
  title: { default: "Aaradhya Travel Services — Premium Travel Experiences", template: "%s | Aaradhya Travel Services" },
  description:
    "Discover extraordinary destinations with Aaradhya Travel Services. Curated domestic and international travel experiences designed to inspire your wanderlust.",
  keywords: [
    "travel agency",
    "luxury travel",
    "domestic travel",
    "international travel",
    "Hyderabad",
    "Aaradhya Travel",
  ],
  icons: {
    icon: [
      { url: "/images/logo-gold.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/images/logo-gold.png",
    apple: "/images/logo-gold.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        {children}
      </body>
    </html>
  );
}

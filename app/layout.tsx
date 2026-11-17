import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Aaradhya Travel Services | Tailor-made Travel",
    template: "%s | Aaradhya Travel Services",
  },
  description: "Plan a tailor-made holiday, cruise, private charter, destination wedding or corporate event with Aaradhya Travel Services in Hyderabad.",
  icons: { icon: "/images/logo-gold.png", apple: "/images/logo-gold.png" },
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

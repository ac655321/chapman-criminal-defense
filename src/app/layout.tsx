import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JsonLd, buildFirmSchema } from "@/components/JsonLd";
import { SITE } from "@/lib/site";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default:
      "Houston Criminal Defense Lawyer | Aaron Chapman Law — Former Harris County Chief Prosecutor",
    template: "%s | Aaron Chapman Law",
  },
  description:
    "Facing criminal charges in Houston, Harris County, or Montgomery County? Former Harris County Chief Prosecutor & NYU Law graduate Aaron Chapman defends DWI, domestic violence, felony assault, robbery, drug, and white-collar cases. 5.0★ Google rated. Available 24/7.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title:
      "Houston Criminal Defense Lawyer | Former Harris County Chief Prosecutor",
    description:
      "Over a decade inside the Harris County DA's Office, NYU School of Law, commercial litigation experience at Susman Godfrey, and 29 five-star Google reviews. Predictable flat-fee defense available 24/7.",
    images: [
      {
        url: "/images/hero-houston-dusk.jpg",
        width: 1600,
        height: 900,
        alt: "Aaron Chapman Law — Houston Criminal Defense Trial Counsel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Houston Criminal Defense Lawyer | Aaron Chapman Law",
    description:
      "Former Harris County Chief Prosecutor defending misdemeanors, serious felonies, DWI, and white-collar charges across Harris & Montgomery Counties.",
    images: ["/images/hero-houston-dusk.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-alabaster text-ink antialiased">
        <JsonLd data={buildFirmSchema()} />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

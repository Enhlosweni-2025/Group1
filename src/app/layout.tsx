import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Eco-Blithe | Empowering Girls. Restoring Dignity.",
  description:
    "Eco-Blithe provides reusable sanitary pads and menstrual health education to empower girls and women in South Africa while protecting the environment.",
  openGraph: {
    title: "Eco-Blithe | Empowering Girls. Restoring Dignity.",
    description:
      "Eco-Blithe provides reusable sanitary pads and menstrual health education to empower girls and women in South Africa while protecting the environment.",
    url: "https://eco-blithe.vercel.app",
    siteName: "Eco-Blithe",
    locale: "en_ZA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eco-Blithe | Empowering Girls. Restoring Dignity.",
    description:
      "Eco-Blithe provides reusable sanitary pads and menstrual health education to empower girls and women in South Africa.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Eco-Blithe",
  description:
    "A women-led social enterprise providing affordable reusable sanitary pads and menstrual health education to reduce period poverty in South Africa.",
  url: "https://eco-blithe.vercel.app",
  telephone: "+27-60-957-1894",
  email: "Ecoblithe3@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bloemfontein",
    addressRegion: "Free State",
    addressCountry: "ZA",
  },
  sameAs: ["https://www.instagram.com/ecoblithe"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${inter.variable} ${plexMono.variable} font-body antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react"
import { Geist, Roboto, Syne } from "next/font/google";
import Navbar from "@/components/navbar/navbar";
import "./globals.css";
import Footer from "@/components/footer/Footer";
import WhatsAppWidget from "@/components/iFrame/WappIframe";
import ChatbaseWidget from "@/components/iFrame/ChatBot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cloudtach.com"),
  title: "CloudTach | Product Development & AI Engineering Studio",
  description: "CloudTach designs and builds websites, web and mobile apps, and AI agents for businesses in the US, Canada, the UK and the Middle East.",
  keywords: 'CloudTach,Cloud Tach, cloud tach, tach, Web design, digital humans, AI Agents, AI, Cloud & Devops cloud tech, custom website development, responsive web design, E-commerce solutions, UI/UX design, Front-end development, Back-end development, Content management systems (CMS), WordPress development, Mobile app development, Web application development',
  robots: 'index, follow', // Fixed: lowercase and proper format
  verification: {
    google: 'VmkUCLV_7sQeaz-siGKZf46j7uAq9UUnEChCwNBlKBw' // Fixed: moved to verification object
  },
  // No title, description or url here: each page then uses its own.
  openGraph: {
    siteName: 'CloudTach',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  }
};

const SITE_URL = "https://www.cloudtach.com";

const services = [
  "AI agents",
  "AI assistants and digital humans",
  "Integration and automation",
  "Cloud and DevOps engineering",
  "QA and testing",
  "UI/UX design",
  "Web applications and websites",
  "Mobile applications",
];

// Company facts for search engines. Keep them the same as on Clutch, LinkedIn and Facebook.
const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "CloudTach",
      alternateName: "Cloud Tach",
      url: SITE_URL,
      logo: `${SITE_URL}/images/cloudtach.png`,
      description: metadata.description,
      foundingDate: "2020",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1001 S Main St Ste 500",
        addressLocality: "Kalispell",
        addressRegion: "MT",
        postalCode: "59901",
        addressCountry: "US",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        url: `${SITE_URL}/contact`,
      },
      areaServed: ["United States", "Canada", "United Kingdom", "Middle East"],
      makesOffer: services.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
      sameAs: [
        "https://www.linkedin.com/company/cloud-tach/",
        "https://www.facebook.com/cloudtach",
        "https://www.instagram.com/cloudtach/",
        "https://clutch.co/profile/cloudtach",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "CloudTach",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
 
  return (
    // Browser extensions such as QuillBot add attributes to <html> before React loads.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${roboto.variable} ${syne.variable} antialiased`}
      >
        <main className="flex flex-col justify-between">
          <Navbar />
          {children}
          <Analytics />
          <WhatsAppWidget />
          {/* <ChatbaseWidget /> */}
          <Footer />
        </main>
      </body>
    </html>
  );
}

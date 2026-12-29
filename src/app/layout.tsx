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
  title: "Cloud Tach | Product Development & AI Engineering Studio.",
  description: "We create beautiful and user-friendly websites, web applications, and mobile apps that bring your vision to life.",
  keywords: 'CloudTach,Cloud Tach, cloud tach, tach, Web design, digital humans, AI Agents, AI, Cloud & Devops cloud tech, custom website development, responsive web design, E-commerce solutions, UI/UX design, Front-end development, Back-end development, Content management systems (CMS), WordPress development, Mobile app development, Web application development',
  robots: 'index, follow', // Fixed: lowercase and proper format
  verification: {
    google: 'VmkUCLV_7sQeaz-siGKZf46j7uAq9UUnEChCwNBlKBw' // Fixed: moved to verification object
  },
  // Optional: Add these for better SEO
  openGraph: {
    title: "Cloudtach | Web Development | Custom Software Solution",
    description: "We create beautiful and user-friendly websites, web apps, and mobile that bring your vision to life.",
    url: 'https://cloudtach.com/',
    siteName: 'CloudTach',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Cloudtach | Web Development | Custom Software Solution",
    description: "We create beautiful and user-friendly websites and web apps that bring your ideas to life. Our team of talented designers & developers focuses on making your products look great",
  }
};

// Schema markup data
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "CloudTach",
  "alternateName": "Cloud Tach",
  "url": "https://cloudtach.com",
  "description": "We create beautiful and user-friendly websites, web apps, and mobile that bring your vision to life."
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "CloudTach",
  "alternateName": "Cloud Tach",
  "url": "https://cloudtach.com",
  "logo": "https://cloudtach.com/images/cloudtach.png",
  "description": "CloudTach specializes in web development, custom software solutions, and cloud technology services.",
  "foundingDate": "2019", // Adjust based on when you started
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "url": "https://cloudtach.com/contact"
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1001 S Main St Ste 500",
    "addressLocality": "Kalispell",
    "addressRegion": "MT",
    "postalCode": "59901",
    "addressCountry": "US"
  },
  "serviceArea": {
    "@type": "Place",
    "name": "Worldwide"
  },
  "knowsAbout": [
    "Web Development",
    "Custom Software Development",
    "Cloud Technology",
    "UI/UX Design",
    "E-commerce Solutions",
    "Mobile App Development"
  ],
  "sameAs": [
    "https://facebook.com/cloudtach", // Add your actual social media URLs
    "https://www.linkedin.com/company/cloud-tach/",
    "https://twitter.com/cloudtach"
  ]
};
const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Web Development Services",
  "provider": {
    "@type": "Organization",
    "name": "CloudTach"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Web Development Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Custom Web Development"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "E-commerce Solutions"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Mobile App Development"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "UI/UX Design"
        }
      }
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
 
  return (
    <html lang="en">
      <head>
        {/* Schema markup scripts */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema)
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema)
          }}
        />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(servicesSchema)
          }}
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

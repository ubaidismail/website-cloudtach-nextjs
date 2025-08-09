import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react"
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/navbar/navbar";
import "./globals.css";
import Footer from "@/components/footer/Footer";
import WhatsAppWidget from "@/components/iFrame/WappIframe";
import ChatbaseWidget from "@/components/iFrame/ChatBot";
import ContactPopup from "@/components/popup/ContactPopup";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cloud Tach | Web Development | Custom Software Solution",
  description: "We create beautiful and user-friendly websites and web apps that bring your ideas to life. Our team of talented designers & developers focuses on making your products look great",
  keywords: 'CloudTach,Cloud Tach, cloud tach, tach, Web design, cloud tech, custom website development, responsive web design, E-commerce solutions, UI/UX design, Front-end development, Back-end development, Content management systems (CMS), WordPress development, Mobile app development, Web application development',
  robots: 'index, follow', // Fixed: lowercase and proper format
  verification: {
    google: 'VmkUCLV_7sQeaz-siGKZf46j7uAq9UUnEChCwNBlKBw' // Fixed: moved to verification object
  },
  // Optional: Add these for better SEO
  openGraph: {
    title: "Cloudtach | Web Development | Custom Software Solution",
    description: "We create beautiful and user-friendly websites and web apps that bring your ideas to life. Our team of talented designers & developers focuses on making your products look great",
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
  "description": "We create beautiful and user-friendly websites and web apps that bring your ideas to life. Our team of talented designers & developers focuses on making your products look great",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://cloudtach.com/search?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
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
    "addressLocality": "Montana", // Your city
    "addressRegion": "United States", // Your state/province
    "addressCountry": "United States" // Your country code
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
    "https://linkedin.com/company/cloudtach",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <main className="flex flex-col justify-between">
          <Navbar />
          <ContactPopup />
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

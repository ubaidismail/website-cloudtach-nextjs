import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react"
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/navbar/navbar";
import "./globals.css";
import Footer from "@/components/footer/Footer";
import WhatsAppWidget from "@/components/iFrame/WappIframe";
import ChatbaseWidget from "@/components/iFrame/ChatBot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cloudtach | Web Development | Custom Software Solution",
  description: "We create beautiful and user-friendly websites and web apps that bring your ideas to life. Our team of talented designers & developers focuses on making your products look great",
  keywords: 'CloudTach, cloud tach, tach, Web design, cloud tech, custom website development, responsive web design, E-commerce solutions, UI/UX design, Front-end development, Back-end development, Content management systems (CMS), WordPress development, Mobile app development, Web application development',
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <main className="flex flex-col justify-between">
          <Navbar />
          {children}
          <Analytics />
          <WhatsAppWidget />
          <ChatbaseWidget />
          <Footer />
        </main>
      </body>
    </html>
  );
}

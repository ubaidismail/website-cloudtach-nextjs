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
  keywords: 'Web design, Custom website development, Responsive web design, E-commerce solutions, UI/UX design, Front-end development, Back-end development, Content management systems (CMS), WordPress development, Mobile app development, Web application development',
  robots:'Index, Follow',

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
